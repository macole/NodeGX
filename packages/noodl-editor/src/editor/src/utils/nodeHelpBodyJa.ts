/**
 * Japanese for the node-help pane body. Keys are the English catalog sentences.
 * A missing key stays English. Node type names and port names stay in English.
 *
 * Loaded with require(), not import: the table is large, and a JSON module
 * keeps TypeScript from inferring a megabyte-scale literal type.
 */
// eslint-disable-next-line @typescript-eslint/no-var-requires
export const nodeHelpBodyJa: Record<string, string> = require('./nodeHelpBodyJaTable.json');
