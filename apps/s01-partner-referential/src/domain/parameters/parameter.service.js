import { prisma } from '../../infra/prisma.js';
import { appendOutbox } from '../../infra/outbox.js';
import { checkCoherence, } from './coherence.js';
import { DELAY_CODES, } from './parameter.types.js';
export class CoherenceError extends Error {
    detail;
    constructor(detail) {
        super(detail.reason ?? 'Paramétrage incohérent');
        this.detail = detail;
        this.name = 'CoherenceError';
    }
}
/** Récupère le paramètre actif (dernière version) pour un code et une branche. */
export async function getActiveParameter(code, branch) {
    return prisma.parameter.findFirst({
        where: { code, branch: branch ?? null, active: true },
        orderBy: { version: 'desc' },
    });
}
/** Pose une nouvelle version d'un paramètre (désactive l'ancienne). */
export async function setParameter(input) {
    return prisma.$transaction(async (tx) => {
        const previous = await tx.parameter.findFirst({
            where: { code: input.code, branch: input.branch ?? null, active: true },
            orderBy: { version: 'desc' },
        });
        const nextVersion = (previous?.version ?? 0) + 1;
        if (previous) {
            await tx.parameter.update({
                where: { id: previous.id },
                data: { active: false },
            });
        }
        const created = await tx.parameter.create({
            data: {
                code: input.code,
                branch: input.branch ?? null,
                value: input.value,
                version: nextVersion,
                active: true,
                createdBy: input.createdBy,
            },
        });
        await appendOutbox(tx, {
            type: 'parameter.version.published',
            subject: `${input.code}:${input.branch ?? 'global'}:v${nextVersion}`,
            data: { code: input.code, branch: input.branch ?? null, version: nextVersion },
        });
        return created;
    });
}
/**
 * Valide un jeu de paramètres de délais pour une branche (RG-31).
 * Persiste le résultat : si incohérent, publie parameter.coherence.violated
 * et lève CoherenceError (la transaction est annulée, l'événement est émis
 * hors transaction via un second appel).
 */
export async function validateParameterSet(input) {
    const branch = input.branch ?? null;
    const merged = await mergeWithCurrentDelayValues(branch, input.values);
    const result = checkCoherence(merged);
    if (!result.valid) {
        // Trace l'événement hors transaction (pas de persistance de paramètre)
        await prisma.$transaction(async (tx) => {
            await appendOutbox(tx, {
                type: 'parameter.coherence.violated',
                subject: `${branch ?? 'global'}`,
                data: {
                    branch,
                    reason: result.reason,
                    minRequired: result.minRequired,
                    actual: result.actual,
                    formula: result.formula,
                },
            });
        });
        throw new CoherenceError(result);
    }
    return result;
}
/** Fusionne les valeurs fournies avec les valeurs actives en base. */
async function mergeWithCurrentDelayValues(branch, overrides) {
    const rows = await prisma.parameter.findMany({
        where: { code: { in: [...DELAY_CODES] }, branch, active: true },
    });
    const map = {};
    for (const row of rows) {
        const raw = row.value;
        const num = typeof raw === 'number' ? raw : Number(raw);
        if (Number.isFinite(num))
            map[row.code] = num;
    }
    for (const [code, value] of Object.entries(overrides)) {
        const num = typeof value === 'number' ? value : Number(value);
        if (Number.isFinite(num))
            map[code] = num;
    }
    const required = [
        'DELAI_REPONSE_LEADERSHIP',
        'DELAI_REPONSE_FAST_TRACK',
        'DELAI_COTATION_LEADER',
        'DELAI_COTATION_DIRECTE',
        'DELAI_SCENARIOS',
        'FENETRE_EGALITE_LEADERSHIP',
        'NB_VAGUES_LEADERSHIP',
    ];
    const missing = required.filter((k) => map[k] === undefined);
    if (missing.length > 0) {
        throw new Error(`Paramètres de délai manquants: ${missing.join(', ')}`);
    }
    return map;
}
/** Vérifie la cohérence des délais actifs d'une branche. */
export async function coherenceCheck(branch) {
    const values = await mergeWithCurrentDelayValues(branch, {});
    return checkCoherence(values);
}
//# sourceMappingURL=parameter.service.js.map