/**
 * Japanese for per-port help. Keys are the English catalog sentences.
 * A missing key stays English. Port names stay in English.
 *
 * Loaded with require(), not import: the table is large, and a JSON module
 * keeps TypeScript from inferring a megabyte-scale literal type.
 */
// eslint-disable-next-line @typescript-eslint/no-var-requires
export const nodePortHelpJa: Record<string, string> = require('./nodePortHelpJaTable.json');
