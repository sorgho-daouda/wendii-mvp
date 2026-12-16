#!/usr/bin/env node
/**
 * Générateur du document Word — Architecture technique Wendii Phase 0
 *
 * Usage :
 *   pnpm install
 *   node generate-architecture-docx.mjs
 *   → produit archi-wendii-phase0.docx dans le répertoire courant
 *
 * Prérequis : Node 20+, package `docx` (npm install docx)
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  Table, TableRow, TableCell, WidthType, AlignmentType,
  BorderStyle, ShadingType, PageBreak, Header, Footer,
  PageNumber, NumberFormat, TabStopType, TabStopPosition,
} from 'docx';

// ============================================================================
// CONSTANTES / STYLES
// ============================================================================

const COLORS = {
  primary: '1E3A5F',       // bleu foncé (titres)
  accent: '2E6DA4',        // bleu moyen (sous-titres)
  success: '2E7D32',       // vert (OK)
  warning: 'E65100',       // orange (attention)
  danger: 'B71C1C',        // rouge (critique)
  muted: '555555',
  light: 'F0F4F8',
  headerBg: '1E3A5F',
  altRowBg: 'F5F8FB',
};

const FONT = 'Calibri';

// ============================================================================
// DONNÉES — SERVICES
// ============================================================================

const SERVICES = [
  {
    id: 'S01',
    name: 'partner-referential-service',
    context: 'P0 — Socle et gouvernance',
    role: 'Référentiels (apériteurs, appétit, capacités, traités) et paramètres v2.3 (fenêtre d\'égalité, tirage, plafond, fast-track, délais, seuils). Source de vérité des paramètres consommés par S02.',
    stack: 'Node.js 22, Fastify 4, Prisma 5, PostgreSQL 16, RabbitMQ (CloudEvents), zod',
    port: 3001,
    database: 'wendii_s01',
    keyRGs: [
      'RG-01 : registre des leaders (désignation par gouvernance)',
      'RG-16 : CAP_AUTO = rétention + traité (éligibilité SC-D)',
      'RG-31 : cohérence des délais (refus d\'un paramétrage incohérent)',
    ],
    endpoints: [
      'GET  /health, /ready',
      'GET  /v1/parameters/:code?branch=',
      'POST /v1/parameters',
      'POST /v1/parameters/:code/validate',
      'GET  /v1/parameters/coherence-check?branch=',
      'GET  /v1/partners, POST /v1/partners',
      'POST /v1/appetites, GET /v1/appetites/eligible-direct',
      'GET  /v1/leaders-registry, POST /v1/leaders-registry',
      'POST /v1/parameters/review',
    ],
    publishedEvents: [
      'parameter.version.published',
      'parameter.coherence.violated',
      'parameter.review.completed',
      'partner.created',
      'partner.appetite.published',
      'leader.registry.updated',
    ],
    consumedEvents: [],
    dependencies: ['PostgreSQL', 'RabbitMQ', 'Keycloak (JWKS)', 'OTel'],
    runbook: [
      'Vérifier les paramètres actifs : GET /v1/parameters/{code}',
      'Si DELAI_SCENARIOS incohérent : S02 refuse les propositions → vérifier via /coherence-check',
      'Publier un changement de paramètre : POST /v1/parameters (rôle admin)',
    ],
  },
  {
    id: 'S02',
    name: 'leader-registry-service',
    context: 'P0, P5a — Cœur de la v2.3',
    role: 'Registre des propositions d\'apérition, fenêtre d\'égalité (RG-20), tirage pondéré reproductible, plafond (RG-25), conflits (RG-28), exclusions (RG-21), conservation du leader (RG-27), défaillance (RG-24).',
    stack: 'Node.js 22, Fastify 4, Prisma 5, PostgreSQL 16, RabbitMQ, jsonwebtoken + jwks-rsa, decimal.js',
    port: 3002,
    database: 'wendii_s02',
    keyRGs: [
      'RG-20 : fenêtre d\'égalité, tirage pondéré avec graine vérifiable',
      'RG-21 : exclusions d\'apériteurs par l\'usager',
      'RG-24 : défaillance → retrait du leadership, réouverture',
      'RG-25 : plafond obligatoire (5 par défaut, par branche et apériteur)',
      'RG-27 : conservation du leader sur modification significative',
      'RG-28 : conflits d\'intérêts (ENTITÉ_LIÉE, APPORTEUR, DÉCLARÉ)',
    ],
    endpoints: [
      'POST /v1/leader-proposals',
      'GET  /v1/leader-proposals/:id',
      'POST /v1/leader-proposals/:id/accept',
      'POST /v1/leader-proposals/:id/arbitrate',
      'GET  /v1/leader-proposals/:id/result',
      'GET  /v1/leader-capacity, GET /v1/leader-capacity/:partnerId',
      'PUT  /v1/leader-capacity/:partnerId',
      'POST /v1/leader-conflits, GET /v1/leader-conflits',
      'POST /v1/leader-conflits/:id/appeal',
      'GET  /v1/leader-stats',
      'GET  /v1/leaders',
    ],
    publishedEvents: [
      'leader.proposal.sent', 'leader.window.opened', 'leader.window.closed',
      'leader.acceptance.received', 'leader.arbitrated', 'leader.designated',
      'leader.capacity.exceeded', 'leader.conflict.detected', 'leader.excluded',
      'leader.failed', 'leader.reopened',
    ],
    consumedEvents: [
      'dossier.submitted', 'dossier.modified',
      'routing.decided', 'quotation.timeout',
      'policy.issued', 'leader.conserved',
      'parameter.version.published',
    ],
    dependencies: ['PostgreSQL', 'RabbitMQ', 'Keycloak', 'S01 (paramètres)'],
    runbook: [
      'Surveiller les fenêtres d\'égalité (leader.window.opened / closed)',
      'Vérifier le plafond : GET /v1/leader-capacity/{partnerId}?branch=',
      'Investigation d\'un arbitrage : GET /v1/leader-proposals/{id}/result (seed, scores)',
      'Si un leader ne cote pas : quotation.timeout → retrait automatique',
    ],
  },
  {
    id: 'S03',
    name: 'capacity-ledger-service',
    context: 'P0 — Socle transverse',
    role: 'Ledger des réservations de capacité non additives (RG-08) : un intervenant présent dans plusieurs scénarios d\'un même dossier réserve UNE SEULE capacité = le MAXIMUM demandé, libérée à la clôture ou à l\'expiration.',
    stack: 'Node.js 22, Fastify 4, Prisma 5, PostgreSQL 16, RabbitMQ, decimal.js',
    port: 3003,
    database: 'wendii_s03',
    keyRGs: [
      'RG-08 : non-additivité structurelle (contrainte @@unique[dossierId, partnerId])',
      'Idempotence de la libération (alreadyReleased)',
      'Libération en bloc par dossier (fin de cycle)',
    ],
    endpoints: [
      'POST /v1/reservations',
      'GET  /v1/reservations/:id',
      'GET  /v1/reservations?dossierId=',
      'POST /v1/reservations/:id/release',
      'POST /v1/reservations/dossier/:dossierId/release',
      'GET  /v1/capacity/:partnerId?branch=',
      'GET  /v1/capacity/dossier?dossierId=',
    ],
    publishedEvents: ['capacity.reserved', 'capacity.released'],
    consumedEvents: [],
    dependencies: ['PostgreSQL', 'RabbitMQ', 'Keycloak'],
    runbook: [
      'Vérifier une réservation : GET /v1/reservations/{id}',
      'Capacité agrégée : GET /v1/capacity/{partnerId}?branch=',
      'Libérer en masse : POST /v1/reservations/dossier/{id}/release',
      'Le montant ne baisse jamais (upsert sur maximum) — si baisse, bug applicatif',
    ],
  },
  {
    id: 'S17',
    name: 'audit-service',
    context: 'P11 — Transverse',
    role: 'Journal immuable de tous les événements métier, chaînage cryptographique SHA-256 (hash = f(prevHash, type, subject, occurredAt, payload)), vérification d\'intégrité, idempotence. S17 est un "event sink" : il ne publie pas sur le bus.',
    stack: 'Node.js 22, Fastify 4, Prisma 5, PostgreSQL 16 (trigger d\'immuabilité), RabbitMQ (binding #), jsonwebtoken',
    port: 3017,
    database: 'wendii_s17',
    keyRGs: [
      'Immuabilité : trigger PostgreSQL BEFORE UPDATE/DELETE → exception',
      'Chaînage : chaque entrée référence prevHash → toute altération est détectable',
      'Idempotence : ProcessedEvent unique (source, eventId) dans la même transaction',
      'Déterminisme : canonicalJSON (tri des clés) garantit le même hash',
    ],
    endpoints: [
      'GET  /v1/audit?eventType=&subject=&correlationId=&from=&to=&limit=&offset=',
      'GET  /v1/audit/:id',
      'GET  /v1/audit/chain/verify?limit=',
      'POST /v1/audit/chain/checkpoint',
      'GET  /v1/audit/chain/checkpoints',
    ],
    publishedEvents: [],
    consumedEvents: ['# (tous les événements métier, sauf audit.*)'],
    dependencies: ['PostgreSQL', 'RabbitMQ', 'Keycloak'],
    runbook: [
      'Vérifier l\'intégrité : GET /v1/audit/chain/verify (valid: true attendu)',
      'Recherche ciblée : GET /v1/audit?correlationId={dossierId}',
      'En cas de rupture de chaîne (valid: false) : investiguer immédiatement, alerter le régulateur',
      'Chaque vérification peut produire un checkpoint (audit trail de l\'audit)',
    ],
  },
  {
    id: 'S20',
    name: 'integration-gateway-service',
    context: 'P0, P11 — Passerelle partenaires',
    role: 'Adaptateurs d\'intégration vers les assureurs et réassureurs : envoi des propositions d\'apérition (HTTP/EDI/MANUAL), réception des cotations (webhook + saisie manuelle), traçabilité des appels. Consomme leader.proposal.sent pour déclencher les dispatches.',
    stack: 'Node.js 22, Fastify 4, Prisma 5, PostgreSQL 16, RabbitMQ, fetch natif, Vault (Phase 1)',
    port: 3020,
    database: 'wendii_s20',
    keyRGs: [
      'Confidentialité : résumé non nominatif tant que le leadership n\'est pas attribué',
      'Idempotence des dispatches (channel + partnerId + channelType unique)',
      'Traçabilité : OutboundCallLog (request/response/durée/erreur)',
    ],
    endpoints: [
      'POST /v1/channels, GET /v1/channels',
      'PATCH /v1/channels/:partnerId/:channelType',
      'POST /v1/dispatches, GET /v1/dispatches?proposalId=',
      'POST /v1/quotations/manual',
      'GET  /v1/quotations?dossierId=',
      'POST /v1/quotations/:id/validate',
      'POST /webhooks/partners/quotation (x-webhook-secret)',
    ],
    publishedEvents: ['dispatch.sent', 'dispatch.failed', 'quotation.received'],
    consumedEvents: ['leader.proposal.sent'],
    dependencies: ['PostgreSQL', 'RabbitMQ', 'Keycloak', 'Vault (prod)', 'S02'],
    runbook: [
      'Vérifier un dispatch : GET /v1/dispatches/{id}',
      'Cotations reçues : GET /v1/quotations?dossierId=',
      'Webhook partenaire : header x-webhook-secret obligatoire (Phase 0)',
      'En Phase 1 : remplacer le secret global par une clé par partenaire via Vault',
    ],
  },
  {
    id: 'S21',
    name: 'ux-service (BFF)',
    context: 'Plateforme — Portail',
    role: 'Backend-for-Frontend : agrège S01/S02/S03 pour les portails, miroir local des utilisateurs Keycloak (création lazy), préférences, cache de vues agrégées (TTL court). En Phase 0, ossature navigable ; écrans métier riches en Phase 1/2.',
    stack: 'Node.js 22, Fastify 4, Prisma 5, PostgreSQL 16, fetch natif, jsonwebtoken, cache DB',
    port: 3000,
    database: 'wendii_s21',
    keyRGs: [
      'RG-25 : tableau de bord de répartition (participants + régulateur, non public)',
      'RG-30 : estimation de délai (Phase 1, mais endpoints prêts)',
      'Devoir de conseil : PortalActionLog (audit des actions utilisateur)',
    ],
    endpoints: [
      'GET  /health, /ready, /bff/health (agrège S01/S02/S03)',
      'GET  /bff/me (création lazy du miroir local)',
      'GET  /bff/preferences, PUT /bff/preferences',
      'GET  /bff/parameters/:code?branch=',
      'GET  /bff/parameters/coherence-check?branch=',
      'GET  /bff/leader-distribution?branch=&partner=&from=&to=',
      'GET  /bff/leaders?branch=&category=',
    ],
    publishedEvents: [],
    consumedEvents: [],
    dependencies: ['PostgreSQL', 'Keycloak', 'S01', 'S02', 'S03'],
    runbook: [
      'Santé agrégée : GET /bff/health (détecte un service interne down)',
      'Profil utilisateur : GET /bff/me',
      'Cache TTL : 60s sur paramètres, 30s sur leader-distribution',
      'En cas d\'erreur 502 : un service amont (S01/S02/S03) est down',
    ],
  },
  {
    id: 'S22',
    name: 'proxy-service',
    context: 'Plateforme — Point d\'entrée unique',
    role: 'Nginx + validateur Node.js : TLS, auth_request vers Keycloak (JWKS), rate-limit, routage L7 vers S21. Seul service exposé en externe (Nord-Sud). Tous les autres services restent sur le réseau interne.',
    stack: 'Nginx 1.27-alpine, validateur Node.js 22 (Fastify 4, jsonwebtoken + jwks-rsa)',
    port: 8443,
    database: '(aucune — sans état)',
    keyRGs: [
      'Nord-sud : tout accès externe passe par S22',
      'Aucune donnée métier stockée (logs → OTel → S17)',
      'Rate-limit : 10 req/s par IP, burst 20',
    ],
    endpoints: [
      'GET  /health (public, relayé depuis S21)',
      'Tout le reste → auth_request → S21',
    ],
    publishedEvents: [
      'proxy.config.published (via outbox Redis en Phase 1)',
      'proxy.rate.limit.exceeded',
      'proxy.security.alert',
    ],
    consumedEvents: [],
    dependencies: ['Keycloak (JWKS)', 'S21'],
    runbook: [
      'Vérifier le certificat TLS : /etc/nginx/certs/tls.crt (dev : auto-signé ; prod : cert-manager)',
      'Tester un 401 : requête sans token → validateur rejette',
      'Tester le rate-limit : >10 req/s → HTTP 429',
      'Logs JSON : /var/log/nginx/access.log (request_id, user_id, upstream)',
    ],
  },
];

// ============================================================================
// HELPERS — PARAGRAPHES ET STYLES
// ============================================================================

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 200 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 32,
        color: COLORS.primary,
        font: FONT,
      }),
    ],
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 300, after: 150 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 26,
        color: COLORS.accent,
        font: FONT,
      }),
    ],
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 100 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 22,
        color: COLORS.muted,
        font: FONT,
      }),
    ],
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 120 },
    alignment: opts.align,
    children: [
      new TextRun({
        text,
        size: opts.size ?? 22,
        bold: opts.bold ?? false,
        italics: opts.italics ?? false,
        color: opts.color ?? '000000',
        font: FONT,
      }),
    ],
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    bullet: { level },
    spacing: { after: 60 },
    children: [
      new TextRun({ text, size: 22, font: FONT }),
    ],
  });
}

function code(text) {
  return new Paragraph({
    spacing: { after: 100 },
    shading: { type: ShadingType.CLEAR, fill: 'F4F4F4' },
    children: [
      new TextRun({
        text,
        font: 'Consolas',
        size: 20,
        color: '333333',
      }),
    ],
  });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

// ============================================================================
// HELPERS — TABLEAUX
// ============================================================================

function cell(text, opts = {}) {
  return new TableCell({
    width: opts.width ? { size: opts.width, type: WidthType.PERCENTAGE } : undefined,
    shading: opts.bg ? { type: ShadingType.CLEAR, fill: opts.bg } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: opts.bold ?? false,
            size: 20,
            color: opts.color ?? '000000',
            font: FONT,
          }),
        ],
      }),
    ],
  });
}

function table(headers, rows, widths) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) =>
      cell(h, {
        bold: true,
        color: 'FFFFFF',
        bg: COLORS.headerBg,
        width: widths?.[i],
      }),
    ),
  });

  const bodyRows = rows.map(
    (row, ri) =>
      new TableRow({
        children: row.map((c, i) =>
          cell(String(c), {
            bg: ri % 2 === 1 ? COLORS.altRowBg : undefined,
            width: widths?.[i],
          }),
        ),
      }),
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...bodyRows],
  });
}

// ============================================================================
// CONSTRUCTION DU DOCUMENT
// ============================================================================

function buildCoverPage() {
  return [
    new Paragraph({
      spacing: { before: 2000, after: 400 },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: 'HUB DIGITAL WENDII',
          bold: true,
          size: 56,
          color: COLORS.primary,
          font: FONT,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 800 },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: 'Architecture technique des microservices — Phase 0',
          size: 32,
          color: COLORS.accent,
          font: FONT,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 200 },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: 'Document de référence pour la mise en service et la maintenance',
          italics: true,
          size: 24,
          color: COLORS.muted,
          font: FONT,
        }),
      ],
    }),
    new Paragraph({
      spacing: { before: 1200, after: 100 },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: `Version 1.0 — ${new Date().toISOString().slice(0, 10)}`,
          size: 22,
          color: COLORS.muted,
          font: FONT,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: 'Périmètre : 7 microservices (S01, S02, S03, S17, S20, S21, S22)',
          size: 20,
          color: COLORS.muted,
          font: FONT,
        }),
      ],
    }),
    pageBreak(),
  ];
}

function buildTableOfContents() {
  const sections = [
    ['1.', 'Vue d\'ensemble', 3],
    ['2.', 'Cartographie des services', 4],
    ['3.', 'Description détaillée par service', 5],
    ['   3.1', 'S01 — partner-referential-service', 5],
    ['   3.2', 'S02 — leader-registry-service', 5],
    ['   3.3', 'S03 — capacity-ledger-service', 6],
    ['   3.4', 'S17 — audit-service', 6],
    ['   3.5', 'S20 — integration-gateway-service', 7],
    ['   3.6', 'S21 — ux-service (BFF)', 7],
    ['   3.7', 'S22 — proxy-service', 8],
    ['4.', 'Infrastructure partagée', 8],
    ['5.', 'Bibliothèques partagées (libs/)', 9],
    ['6.', 'Patterns et conventions transverses', 10],
    ['7.', 'Déploiement (Docker Compose / Helm)', 11],
    ['8.', 'Opérations et maintenance', 12],
    ['9.', 'Annexes', 13],
  ];

  const lines = [h1('Table des matières')];
  for (const [num, title] of sections) {
    lines.push(
      new Paragraph({
        spacing: { after: 80 },
        tabStops: [
          { type: TabStopType.RIGHT, position: TabStopPosition.MAX },
        ],
        children: [
          new TextRun({ text: `${num}  ${title}`, size: 22, font: FONT }),
        ],
      }),
    );
  }
  lines.push(pageBreak());
  return lines;
}

function buildOverview() {
  return [
    h1('1. Vue d\'ensemble'),
    p(
      'Le socle Phase 0 du Hub Digital Wendii matérialise les fondations techniques ' +
      'de la plateforme : référentiels et paramètres, registre des leaders (fenêtre ' +
      'd\'égalité et tirage pondéré), ledger de capacité non additive, journal d\'audit ' +
      'immuable, passerelle d\'intégration partenaires, BFF et proxy d\'entrée.',
    ),
    p(
      'Ce document décrit chaque microservice (rôle, stack, dépendances, API, événements, ' +
      'runbook), l\'infrastructure partagée, les bibliothèques communes, les patterns ' +
      'transverses, et les procédures de déploiement et d\'exploitation. Il est destiné ' +
      'aux équipes de mise en service et de maintenance.',
    ),
    h2('1.1 Principes architecturaux'),
    bullet('Database per service : chaque service possède sa base dédiée (wendii_s01, wendii_s02, …). Aucun accès croisé à la base d\'un autre service.'),
    bullet('Événements de domaine : communication asynchrone via RabbitMQ + CloudEvents 1.0. Chaque service publie via un outbox transactionnel.'),
    bullet('Idempotence : tout consommateur enregistre les événements traités (ProcessedEvent) — la livraison RabbitMQ est at-least-once.'),
    bullet('Sécurité : JWT Keycloak vérifié via JWKS dans chaque service. RBAC par rôle (admin, assureur, regulateur, usager, apporteur, gouvernance).'),
    bullet('Observabilité : OpenTelemetry (traces) + Pino (logs JSON) + Prometheus (métriques). Identifiant de corrélation = dossierId / x-request-id.'),
    bullet('Point d\'entrée unique : seul S22 (Nginx) est exposé en externe. Tous les autres services sont sur le réseau interne (ClusterIP en K8s).'),
    bullet('Pas de db-service : le provisionnement des bases est un acte d\'infrastructure (Terraform/Helm + CloudNativePG). Les migrations sont portées par chaque service (prisma migrate deploy).'),
    h2('1.2 Stack technique commune'),
    table(
      ['Composant', 'Choix', 'Justification'],
      [
        ['Runtime', 'Node.js 22 LTS', 'LTS, compatible Prisma/pnpm, faible empreinte mémoire'],
        ['Framework HTTP', 'Fastify 4', 'Perf, écosystème mature, injection de plugins'],
        ['ORM', 'Prisma 5', 'Schéma typé, migrations versionnées, client TS'],
        ['Base de données', 'PostgreSQL 16', 'JSONB, décimales exactes, triggers (immuabilité S17)'],
        ['Bus', 'RabbitMQ 3.13', 'Topics, DLQ, maturité opérationnelle'],
        ['Auth', 'Keycloak 24', 'OIDC, JWKS, fédération, RBAC realm roles'],
        ['Validation', 'zod', 'Schemas TS, messages d\'erreur clairs'],
        ['Décimales', 'decimal.js', 'Calculs monétaires exacts (pas de flottants)'],
        ['Observabilité', 'OTel + Pino + Prometheus + Grafana', 'Traces, logs structurés, métriques'],
      ],
      [20, 30, 50],
    ),
    pageBreak(),
  ];
}

function buildCartography() {
  const rows = SERVICES.map((s) => [
    s.id,
    s.name,
    String(s.port),
    s.database,
    s.dependencies.join(', '),
  ]);
  return [
    h1('2. Cartographie des services'),
    p(
      'Vue synthétique des 7 microservices du socle Phase 0. La colonne « Dépendances » ' +
      'liste les services amont et l\'infrastructure strictement nécessaires au fonctionnement.',
    ),
    table(
      ['ID', 'Service', 'Port', 'Base', 'Dépendances'],
      rows,
      [6, 26, 8, 18, 42],
    ),
    h2('2.1 Communication inter-services'),
    p('Deux modes coexistent :'),
    bullet('Synchrone (HTTP/REST) : uniquement quand une réponse immédiate est requise (S21 → S01/S02/S03, S02 → S01 pour les paramètres).'),
    bullet('Asynchrone (RabbitMQ) : par défaut pour tous les effets de bord (S02 publie leader.designated → S17 l\'archive, S20 dispatche, etc.).'),
    p(
      'Aucun appel synchrone inter-services métier n\'est fait en dehors de S21 (BFF) ' +
      'et de S02 → S01 (lecture de paramètres). Cela limite le couplage et facilite ' +
      'la résilience.',
    ),
    pageBreak(),
  ];
}

function buildServiceSection(s) {
  return [
    h2(`3.${s.id === 'S01' ? '1' : s.id === 'S02' ? '2' : s.id === 'S03' ? '3' : s.id === 'S17' ? '4' : s.id === 'S20' ? '5' : s.id === 'S21' ? '6' : '7'} ${s.id} — ${s.name}`),
    p(`Contexte : ${s.context}`, { italics: true, color: COLORS.muted }),
    h3('Rôle'),
    p(s.role),
    h3('Stack technique'),
    p(s.stack),
    h3('Accès'),
    table(
      ['Élément', 'Valeur'],
      [
        ['Port interne', String(s.port)],
        ['Base de données', s.database],
        ['Dépendances', s.dependencies.join(', ')],
      ],
      [30, 70],
    ),
    h3('Règles de gestion couvertes'),
    ...s.keyRGs.map((rg) => bullet(rg)),
    h3('Endpoints HTTP principaux'),
    ...s.endpoints.map((e) => bullet(e)),
    h3('Événements publiés'),
    s.publishedEvents.length > 0
      ? s.publishedEvents.map((e) => bullet(e))
      : [p('(aucun — service sans outbox)', { italics: true })],
    h3('Événements consommés'),
    s.consumedEvents.length > 0
      ? s.consumedEvents.map((e) => bullet(e))
      : [p('(aucun)', { italics: true })],
    h3('Runbook de maintenance'),
    ...s.runbook.map((r) => bullet(r)),
    pageBreak(),
  ];
}

function buildServiceDetails() {
  const out = [h1('3. Description détaillée par service')];
  for (const s of SERVICES) {
    out.push(...buildServiceSection(s));
  }
  return out;
}

function buildInfrastructure() {
  return [
    h1('4. Infrastructure partagée'),
    h2('4.1 PostgreSQL 16'),
    p(
      'Une base par service (database per service). Provisionnement par CloudNativePG ' +
      '(opérateur Kubernetes) en production, par init.sql en développement. ' +
      'Aucun accès croisé entre bases.',
    ),
    table(
      ['Base', 'Service', 'Volume (dev)'],
      [
        ['wendii_s01', 'S01 partner-referential', '10 Gi'],
        ['wendii_s02', 'S02 leader-registry', '10 Gi'],
        ['wendii_s03', 'S03 capacity-ledger', '10 Gi'],
        ['wendii_s17', 'S17 audit', '20 Gi (croissance linéaire)'],
        ['wendii_s20', 'S20 integration-gateway', '10 Gi'],
        ['wendii_s21', 'S21 ux-service', '5 Gi'],
      ],
      [25, 35, 40],
    ),
    h2('4.2 RabbitMQ 3.13'),
    p(
      'Exchange unique `wendii.events` (topic, durable). Chaque service consomme via ' +
      'sa propre queue (`s02-leader-registry`, `s17-audit`, `s20-integration-gateway`). ' +
      'Format des messages : CloudEvents 1.0 structuré (JSON).',
    ),
    bullet('S17 utilise le binding # (tous les événements) avec un handler catch-all.'),
    bullet('Les autres services utilisent des bindings explicites (event.type).'),
    bullet('DLQ à configurer en Phase 1 (x-dead-letter-exchange vers wendii.events.dlq).'),
    h2('4.3 Keycloak 24'),
    p(
      'Realm `wendii` avec 6 rôles : admin, apporteur, assureur, gouvernance, ' +
      'regulateur, usager. Clients OIDC : s21-bff (public, PKCE), et un client par ' +
      'service (service account). Les services vérifient le JWT via JWKS ' +
      '(`/realms/wendii/protocol/openid-connect/certs`).',
    ),
    h2('4.4 OpenTelemetry + Prometheus + Grafana'),
    p(
      'Chaque service expose des traces OTLP (port 4318) au collector, qui les relaie ' +
      'selon la configuration. Prometheus scrape les endpoints /metrics (Phase 1). ' +
      'Grafana est pré-provisionné avec la datasource Prometheus.',
    ),
    h2('4.5 Vault et Temporal'),
    p(
      'Vault (dev, mode in-memory) stocke les identifiants partenaires de S20 (Phase 1). ' +
      'Temporal est déployé mais non utilisé en Phase 0 — il accueillera les workflows ' +
      'S08/S13 en Phase 1+ (orchestration de scénarios, engagements fermes).',
    ),
    pageBreak(),
  ];
}

function buildLibs() {
  return [
    h1('5. Bibliothèques partagées (libs/)'),
    p(
      'Les libs/ factorisent le code commun à tous les services. Chaque lib est un ' +
      'package pnpm workspace consommable via @wendii/<nom>.',
    ),
    table(
      ['Lib', 'Rôle', 'Dépendances'],
      [
        ['@wendii/config', 'Chargement + validation des variables d\'environnement (zod)', 'zod'],
        ['@wendii/logger', 'Logger Pino structuré (redaction secrets, corrélation)', 'pino'],
        ['@wendii/auth', 'Vérification JWT Keycloak (JWKS), RBAC, plugin Fastify', 'jsonwebtoken, jwks-rsa, fastify-plugin'],
        ['@wendii/events', 'CloudEvents, outbox transactionnel, publisher/consumer RabbitMQ, idempotence', 'amqplib'],
        ['@wendii/money', 'Arithmétique monétaire (decimal.js), RG-08/RG-16', 'decimal.js'],
        ['@wendii/contracts', 'Types partagés des événements et APIs (aucun runtime)', '(aucune)'],
      ],
      [22, 50, 28],
    ),
    h2('5.1 Conventions d\'usage'),
    bullet('Tous les services utilisent @wendii/logger (jamais pino directement).'),
    bullet('Tous les services utilisent @wendii/config pour les variables d\'environnement.'),
    bullet('Les événements publiés sont typés via @wendii/contracts (satisfies).'),
    bullet('Les montants passent exclusivement par @wendii/money (jamais de Number flottant).'),
    bullet('Le plugin @wendii/auth/fastify fournit app.authenticate et app.requireRole([...]).'),
    pageBreak(),
  ];
}

function buildPatterns() {
  return [
    h1('6. Patterns et conventions transverses'),
    h2('6.1 Outbox transactionnel'),
    p(
      'Chaque service possède une table `outbox_entry`. Les événements sont écrits ' +
      'dans la même transaction que l\'agrégat, puis relayés vers RabbitMQ par un ' +
      'worker (relayOutbox). Cela garantit qu\'un événement n\'est publié que si ' +
      'la transaction métier a bien été commitée.',
    ),
    h2('6.2 Idempotence des consommateurs'),
    p(
      'Chaque service consommateur possède une table `processed_event` avec une ' +
      'contrainte unique (source, event_id). Le handler insère cette ligne DANS ' +
      'la transaction du traitement métier : si le handler échoue, tout est annulé ' +
      '(le message sera re-livré) ; si l\'événement a déjà été traité, la contrainte ' +
      'unique fait sortir proprement (no-op).',
    ),
    h2('6.3 CloudEvents 1.0'),
    p(
      'Format structuré JSON : { specversion, id, source, type, subject, time, data }. ' +
      'Le `id` sert de clé d\'idempotence, le `type` sert de routing key RabbitMQ, ' +
      'le `source` identifie le service émetteur.',
    ),
    h2('6.4 JWT et RBAC'),
    p(
      'Chaque requête HTTP porte un Bearer JWT. Le token est vérifié via JWKS ' +
      '(clés publiques Keycloak), avec issuer/audience stricts. Les rôles sont lus ' +
      'dans realm_access.roles. Les routes protégées utilisent ' +
      'preHandler: [app.authenticate, app.requireRole([...])].',
    ),
    h2('6.5 Identifiant de corrélation'),
    p(
      'Chaque requête entrante reçoit un x-request-id (généré si absent). Cet ID ' +
      'est propagé dans tous les logs (Pino) et dans les événements (' +
      'correlationId = dossierId quand disponible). S17 permet de reconstituer ' +
      'la trace complète d\'un dossier via GET /v1/audit?correlationId={dossierId}.',
    ),
    h2('6.6 Pas de flottants pour les montants'),
    p(
      'Tous les calculs monétaires utilisent decimal.js. Les colonnes PostgreSQL ' +
      'sont en NUMERIC(18,2) (Prisma Decimal). Les APIs échangent des montants ' +
      'sous forme de chaînes ("1500000.00"), jamais de Number.',
    ),
    pageBreak(),
  ];
}

function buildDeployment() {
  return [
    h1('7. Déploiement (Docker Compose / Helm)'),
    h2('7.1 Développement local — Docker Compose'),
    p(
      'Le fichier infra/docker/docker-compose.yml déclare l\'infrastructure ' +
      '(PostgreSQL, RabbitMQ, Keycloak, Vault, Temporal, OTel, Prometheus, Grafana) ' +
      'et les 7 services applicatifs, avec un couple migrate/runtime par service.',
    ),
    code('cd infra/docker\ndocker compose build --no-cache --pull\ndocker compose up -d'),
    p(
      'Chaque service a deux images distinctes : wendii/<service>:latest-migrate ' +
      '(cible migrate, exécute prisma migrate deploy) et wendii/<service>:latest ' +
      '(cible runtime, exécute node dist/server.js). Les tags distincts évitent ' +
      'que le build runtime écrase le tag migrate.',
    ),
    h2('7.2 Production — Helm'),
    p(
      'Le chart infra/helm/wendii/ déploie les services en Kubernetes avec : ' +
      'Deployment (replicaCount), Service ClusterIP, Secrets pour les URLs DB, ' +
      'Job de migration (hook post-install/post-upgrade).',
    ),
    code('helm upgrade --install wendii infra/helm/wendii \\\n  --namespace wendii --create-namespace \\\n  --set global.imageTag=0.1.0'),
    h2('7.3 Provisionnement des bases'),
    p(
      'En production, Terraform (infra/terraform/) crée les clusters CloudNativePG ' +
      '(un par service) et les secrets Kubernetes contenant les URLs PostgreSQL. ' +
      'Les mots de passe sont générés par random_password et ne sont jamais en clair.',
    ),
    h2('7.4 Migrations'),
    p(
      'Chaque service applique ses propres migrations via prisma migrate deploy, ' +
      'exécuté par un Job Helm (post-install, post-upgrade) ou par le conteneur ' +
      'sXX-migrate en Compose. Aucun service central ne gère les migrations — ' +
      'c\'est la conséquence directe du retrait du db-service.',
    ),
    pageBreak(),
  ];
}

function buildOperations() {
  return [
    h1('8. Opérations et maintenance'),
    h2('8.1 Healthchecks'),
    p(
      'Chaque service expose GET /health (liveness) et GET /ready (readiness, ' +
      'avec ping DB). S21 expose aussi GET /bff/health qui agrège l\'état de ' +
      'S01/S02/S03 (utile pour un diagnostic rapide).',
    ),
    h2('8.2 Logs'),
    p(
      'Tous les logs sont émis via Pino en JSON structuré, avec les champs : ' +
      'time, level, service, correlationId, msg, et les champs contextuels ' +
      '(dossierId, partnerId, etc.). Les secrets sont masqués par la configuration ' +
      'de redaction de @wendii/logger.',
    ),
    h2('8.3 Métriques et traces'),
    p(
      'En Phase 0, les traces OTLP sont envoyées au collector (mode debug). ' +
      'En Phase 1, activer les exporters Prometheus/Loki pour les dashboards Grafana. ' +
      'Les métriques essentielles à surveiller :',
    ),
    bullet('http_requests_total (par service, par route, par code)'),
    bullet('http_request_duration_seconds (p50/p95/p99)'),
    bullet('rabbitmq_queue_messages (S02, S17, S20)'),
    bullet('leader_arbitrage_total (S02, taux de désignation)'),
    bullet('capacity_reserved_total (S03, capacité engagée)'),
    bullet('audit_entry_total (S17, croissance)'),
    h2('8.4 Runbook par service'),
    p('Voir la section 3 de ce document — chaque service a son runbook dédié.'),
    h2('8.5 Incidents fréquents'),
    table(
      ['Symptôme', 'Cause probable', 'Action'],
      [
        ['sXX-migrate exit 1', 'Base absente / tag partagé / engine Prisma', 'Vérifier logs, tags distincts, PRISMA_CLI_BINARY_TARGETS'],
        ['@prisma/client did not initialize', '.prisma absent du deploy', 'Vérifier find + cp .prisma dans Dockerfile'],
        ['Cannot find module dist/server.js', 'Tag migrate = runtime', 'Tags distincts + target: migrate/runtime'],
        ['JWT invalide', 'JWKS_URI / JWT_ISSUER désalignés', 'Vérifier la config env (interne vs public)'],
        ['Plafond atteint (409)', 'RG-25', 'Vérifier /v1/leader-capacity, libérer à l\'émission'],
        ['Chaîne S17 invalide', 'Altération en base', 'Investiguer immédiatement, alerter le régulateur'],
      ],
      [28, 32, 40],
    ),
    pageBreak(),
  ];
}

function buildAnnexes() {
  return [
    h1('9. Annexes'),
    h2('9.1 Matrice RBAC (Phase 0)'),
    table(
      ['Endpoint', 'usager', 'assureur', 'regulateur', 'admin'],
      [
        ['GET /v1/parameters/*', '—', '—', '✓', '✓'],
        ['POST /v1/parameters/*', '—', '—', '—', '✓'],
        ['GET /v1/leader-proposals/:id', '✓', '✓', '✓', '✓'],
        ['POST /v1/leader-proposals/:id/accept', '—', '✓', '—', '✓'],
        ['POST /v1/leader-proposals/:id/arbitrate', '—', '—', '—', '✓'],
        ['GET /v1/leader-capacity', '—', '—', '✓', '✓'],
        ['GET /v1/leader-stats', '—', '✓', '✓', '✓'],
        ['GET /v1/audit', '—', '—', '✓', '✓'],
        ['POST /v1/audit/chain/checkpoint', '—', '—', '—', '✓'],
        ['GET /bff/me', '✓', '✓', '✓', '✓'],
        ['GET /bff/leader-distribution', '—', '✓', '✓', '✓'],
      ],
      [40, 15, 15, 15, 15],
    ),
    h2('9.2 Matrice des événements'),
    table(
      ['Événement', 'Émetteur', 'Consommateurs'],
      [
        ['parameter.version.published', 'S01', 'S02'],
        ['partner.created', 'S01', 'S17'],
        ['leader.proposal.sent', 'S02', 'S15, S16, S20'],
        ['leader.window.opened', 'S02', 'S15, S17'],
        ['leader.acceptance.received', 'S02', 'S15'],
        ['leader.arbitrated', 'S02', 'S17, S19'],
        ['leader.designated', 'S02', 'S08, S17'],
        ['leader.failed', 'S02', 'S08, S15'],
        ['capacity.reserved', 'S03', 'S17'],
        ['capacity.released', 'S03', 'S17'],
        ['dispatch.sent', 'S20', 'S17'],
        ['quotation.received', 'S20', 'S02, S08'],
        ['dossier.submitted', 'S04', 'S05, S15'],
        ['dossier.modified', 'S05', 'S02, S08, S15, S21'],
        ['routing.decided', 'S06', 'S07, S08, S17, S19'],
        ['policy.issued', 'S14', 'S02, S19'],
      ],
      [35, 15, 50],
    ),
    h2('9.3 Ports et URLs (développement)'),
    table(
      ['Service', 'Port hôte', 'URL locale'],
      [
        ['S01 partner-referential', '3001', 'http://localhost:3001'],
        ['S02 leader-registry', '3002', 'http://localhost:3002'],
        ['S03 capacity-ledger', '3003', 'http://localhost:3003'],
        ['S17 audit', '3017', 'http://localhost:3017'],
        ['S20 integration-gateway', '3020', 'http://localhost:3020'],
        ['S21 ux-service (BFF)', '3000', 'http://localhost:3000'],
        ['S22 proxy', '8443', 'https://localhost:8443'],
        ['Keycloak', '8080', 'http://localhost:8080'],
        ['RabbitMQ Management', '15672', 'http://localhost:15672'],
        ['Grafana', '3001', 'http://localhost:3001'],
        ['Prometheus', '9090', 'http://localhost:9090'],
        ['Temporal UI', '8233', 'http://localhost:8233'],
        ['Vault', '8200', 'http://localhost:8200'],
      ],
      [40, 20, 40],
    ),
    h2('9.4 Comptes de test'),
    table(
      ['Utilisateur', 'Mot de passe', 'Rôle'],
      [
        ['test.usager', 'Test1234!', 'usager'],
        ['test.apporteur', 'Test1234!', 'apporteur'],
        ['test.assureur', 'Test1234!', 'assureur'],
        ['test.regulateur', 'Test1234!', 'regulateur'],
        ['test.admin', 'Test1234!', 'admin + gouvernance'],
      ],
      [30, 30, 40],
    ),
  ];
}

function buildHeaderFooter() {
  return {
    headers: {
      default: new Header({
        children: [
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            children: [
              new TextRun({
                text: 'Hub Digital Wendii — Architecture technique Phase 0',
                size: 18,
                color: COLORS.muted,
                font: FONT,
              }),
            ],
          }),
        ],
      }),
    },
    footers: {
      default: new Footer({
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: 'Page ', size: 18, color: COLORS.muted, font: FONT }),
              new TextRun({ children: [PageNumber.CURRENT], size: 18, color: COLORS.muted, font: FONT }),
              new TextRun({ text: ' / ', size: 18, color: COLORS.muted, font: FONT }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, color: COLORS.muted, font: FONT }),
            ],
          }),
        ],
      }),
    },
  };
}

// ============================================================================
// MAIN
// ============================================================================

async function main() {
  const outputPath = path.resolve(
    process.argv[2] ?? 'archi-wendii-phase0.docx',
  );

  const { headers, footers } = buildHeaderFooter();

  const doc = new Document({
    creator: 'Wendii Platform Team',
    title: 'Architecture technique — Phase 0',
    description: 'Document de référence pour la mise en service et la maintenance',
    styles: {
      default: {
        document: {
          run: { font: FONT, size: 22 },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        headers,
        footers,
        children: [
          ...buildCoverPage(),
          ...buildTableOfContents(),
          ...buildOverview(),
          ...buildCartography(),
          ...buildServiceDetails(),
          ...buildInfrastructure(),
          ...buildLibs(),
          ...buildPatterns(),
          ...buildDeployment(),
          ...buildOperations(),
          ...buildAnnexes(),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);

  const stats = fs.statSync(outputPath);
  console.log(`✅ Document généré : ${outputPath}`);
  console.log(`   Taille : ${(stats.size / 1024).toFixed(1)} Ko`);
  console.log(`   Services documentés : ${SERVICES.length}`);
  console.log(`   Sections : 9 (vue d'ensemble → annexes)`);
}

main().catch((err) => {
  console.error('❌ Erreur génération :', err);
  process.exit(1);
});