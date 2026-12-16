-- ============================================================================
-- Hub Digital Wendii — Phase 0 — PostgreSQL initialization
-- ============================================================================
-- Exécuté UNE SEULE FOIS par l'entrypoint officiel de l'image `postgres:16`
-- (répertoire /docker-entrypoint-initdb.d/), au premier démarrage du volume
-- `pg_data`. Sur un volume existant, ce script est IGNORÉ.
--
-- Pour le rejouer en développement :
--   docker compose -f infra/docker/docker-compose.yml down postgres
--   docker volume rm infra_docker_pg_data
--   docker compose -f infra/docker/docker-compose.yml up -d postgres
--
-- Principe d'architecture (db-service retiré) :
--   - Une base par microservice   (database per service)
--   - Le provisionnement est un acte d'infrastructure (ce script)
--   - Les migrations sont portées par chaque service (Prisma Migrate),
--     déclenchées par le pipeline CI/CD — pas ici.
-- ============================================================================


-- ----------------------------------------------------------------------------
-- Timezone serveur : UTC
-- ----------------------------------------------------------------------------
-- Les applications doivent toujours travailler en UTC. Ce réglage est le
-- défaut côté serveur ; chaque service peut le surcharger via `TZ=UTC` dans
-- son environnement (recommandé pour la cohérence des logs).
ALTER DATABASE postgres SET timezone TO 'UTC';


-- ----------------------------------------------------------------------------
-- Bases de la Phase 0 (Socle)
-- ----------------------------------------------------------------------------
-- Une base dédiée par service. `POSTGRES_USER` (wendii en dev) est le
-- propriétaire du cluster et a donc tous les droits sur ces bases.
-- En production, chaque base est créée par Terraform/Helm (opérateur
-- CloudNativePG) avec un rôle applicatif dédié (cf. section « Hardening »).
--
-- Les bases sont créées sans template spécifique : elles héritent de
-- l'encodage et de la locale du cluster (UTF8 par défaut sur l'image
-- officielle `postgres:16`).

-- S01 — partner-referential-service
--   Référentiels (apériteurs, appétit, capacités, traités) + paramètres v2.3
CREATE DATABASE wendii_s01 WITH ENCODING 'UTF8';

-- S02 — leader-registry-service
--   Registre des leaders : fenêtre d'égalité (RG-20), tirage pondéré,
--   plafond (RG-25), conflits (RG-28), exclusions (RG-21)
CREATE DATABASE wendii_s02 WITH ENCODING 'UTF8';

-- S03 — capacity-ledger-service
--   Réservations non additives (RG-08), mouvements, snapshots
CREATE DATABASE wendii_s03 WITH ENCODING 'UTF8';

-- S17 — audit-service
--   Journal immuable (chaînage cryptographique), idempotence des consommateurs
CREATE DATABASE wendii_s17 WITH ENCODING 'UTF8';

-- S20 — integration-gateway-service
--   Canaux d'intégration, dispatches vers partenaires, cotations reçues
CREATE DATABASE wendii_s20 WITH ENCODING 'UTF8';

-- S21 — ux-service (BFF)
--   État minimal du BFF : utilisateurs portail (miroir Keycloak),
--   préférences, cache de vues agrégées
CREATE DATABASE wendii_s21 WITH ENCODING 'UTF8';

-- Note : S22 proxy-service n'a PAS de base (Option A retenue) :
--   Nginx + validateur JWT sans état, logs via Pino → OTel → S17.


-- ----------------------------------------------------------------------------
-- Timezone UTC sur chaque base applicative
-- ----------------------------------------------------------------------------
-- `ALTER DATABASE ... SET timezone` doit être exécuté DANS la base cible.
-- On utilise les méta-commandes psql (`\c`) supportées par l'entrypoint.
\c wendii_s01
ALTER DATABASE wendii_s01 SET timezone TO 'UTC';

\c wendii_s02
ALTER DATABASE wendii_s02 SET timezone TO 'UTC';

\c wendii_s03
ALTER DATABASE wendii_s03 SET timezone TO 'UTC';

\c wendii_s17
ALTER DATABASE wendii_s17 SET timezone TO 'UTC';

\c wendii_s20
ALTER DATABASE wendii_s20 SET timezone TO 'UTC';

\c wendii_s21
ALTER DATABASE wendii_s21 SET timezone TO 'UTC';

-- Revenir à la base d'administration (propreté)
\c postgres


-- ----------------------------------------------------------------------------
-- S17 — Immuabilité du journal d'audit
-- ----------------------------------------------------------------------------
-- La table `audit_entry` est créée par la PREMIÈRE migration Prisma de S17
-- (apps/s17-audit/prisma/migrations/*/migration.sql). Rien à faire ici :
-- les contraintes d'immuabilité seront posées DANS cette migration, car elles
-- nécessitent que la table existe.
--
-- Rappel de ce qui est attendu dans la migration S17 (déjà documenté dans
-- le message de livraison de S17) :
--
--   CREATE OR REPLACE FUNCTION audit_entry_immutable()
--   RETURNS TRIGGER AS $$
--   BEGIN
--     RAISE EXCEPTION 'audit_entry is append-only (attempted %)', TG_OP;
--   END;
--   $$ LANGUAGE plpgsql;
--
--   CREATE TRIGGER trg_audit_entry_immutable
--     BEFORE UPDATE OR DELETE ON audit_entry
--     FOR EACH ROW EXECUTE FUNCTION audit_entry_immutable();
--
-- Un trigger est préféré à un `REVOKE` car il protège y compris contre le
-- propriétaire de la table (utile en dev où le user applicatif est superuser).


-- ----------------------------------------------------------------------------
-- HARDENING (commenté — à activer en production, pas en dev)
-- ----------------------------------------------------------------------------
-- En production, les services NE doivent PAS se connecter avec
-- POSTGRES_USER (superuser). Chaque service utilise un rôle dédié, créé par
-- Terraform/Helm à partir de Vault (cf. architecture § 2.3).
--
-- Modèle à reproduire pour chaque base (exemple pour S01) :
--
--   -- Créer le rôle applicatif (hors du cluster dev ; fait par Terraform)
--   CREATE ROLE wendii_s01_app LOGIN PASSWORD '<from-vault>';
--
--   -- Se connecter à la base du service
--   \c wendii_s01
--
--   -- Droits minimaux : pas de CREATE sur public (les migrations le font
--   -- via un rôle de migration distinct)
--   REVOKE ALL ON SCHEMA public FROM PUBLIC;
--   GRANT CONNECT ON DATABASE wendii_s01 TO wendii_s01_app;
--   GRANT USAGE ON SCHEMA public TO wendii_s01_app;
--   GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO wendii_s01_app;
--   GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO wendii_s01_app;
--   ALTER DEFAULT PRIVILEGES IN SCHEMA public
--     GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO wendii_s01_app;
--
--   -- Rôle de migration distinct (utilisé par `prisma migrate deploy`)
--   CREATE ROLE wendii_s01_migrator LOGIN PASSWORD '<from-vault>';
--   GRANT CREATE ON SCHEMA public TO wendii_s01_migrator;
--
-- En Phase 0 dev, on s'en tient à POSTGRES_USER (wendii), ce qui est
-- suffisant et accélère l'itération. Le durcissement est traité en Phase 1
-- avec l'infrastructure Helm/CloudNativePG.
--
-- Rotation des identifiants : gérée par Vault + side-car, jamais par cette
-- init.sql (cf. ex-db-service retiré : « Rotation des identifiants → Coffre
-- de secrets »).


-- ----------------------------------------------------------------------------
-- Notes pour les phases suivantes (ne PAS décommenter en Phase 0)
-- ----------------------------------------------------------------------------
-- Au fur et à mesure des phases, ajouter ici les bases des services activés.
-- Chaque ajout doit être coordonné avec :
--   - l'ajout du bloc `sXX-migrate` + `sXX-service` dans docker-compose.yml
--   - l'ajout de la base dans Terraform/Helm pour la production
--
-- Phase 1 (scénario direct) :
-- CREATE DATABASE wendii_s04 WITH ENCODING 'UTF8';  -- intake
-- CREATE DATABASE wendii_s05 WITH ENCODING 'UTF8';  -- qualification
-- CREATE DATABASE wendii_s06 WITH ENCODING 'UTF8';  -- routing
-- CREATE DATABASE wendii_s07 WITH ENCODING 'UTF8';  -- quotation
-- CREATE DATABASE wendii_s08 WITH ENCODING 'UTF8';  -- scenario-orchestrator
-- CREATE DATABASE wendii_s11 WITH ENCODING 'UTF8';  -- consolidation
-- CREATE DATABASE wendii_s12 WITH ENCODING 'UTF8';  -- offer
-- CREATE DATABASE wendii_s14 WITH ENCODING 'UTF8';  -- policy
-- CREATE DATABASE wendii_s15 WITH ENCODING 'UTF8';  -- workflow-sla
-- CREATE DATABASE wendii_s16 WITH ENCODING 'UTF8';  -- notification
-- CREATE DATABASE wendii_s18 WITH ENCODING 'UTF8';  -- document
--
-- Phase 2 (coassurance) :
-- CREATE DATABASE wendii_s09 WITH ENCODING 'UTF8';  -- coinsurance
-- CREATE DATABASE wendii_s13 WITH ENCODING 'UTF8';  -- commitment
-- CREATE DATABASE wendii_s19 WITH ENCODING 'UTF8';  -- reporting
--
-- Phase 3 (réassurance et mixte) :
-- CREATE DATABASE wendii_s10 WITH ENCODING 'UTF8';  -- reinsurance
-- ============================================================================