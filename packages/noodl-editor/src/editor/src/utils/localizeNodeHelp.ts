/**
 * Japanese for the node-help pane.
 *
 * The catalog stays English: tests, the docs site and the authoring loop read
 * that text as the canonical sentence. This module only rewrites what the
 * editor draws, and only after the locale is Japanese. A missing line stays
 * English rather than blocking the pane.
 */
import { getUiLocale, t } from '@noodl-core-ui/i18n';

import { formatInline } from './nodeDocs';
import { nodeHelpJa } from './nodeHelpJa';

const HEADINGS = ['When to use it', 'Ports at runtime', 'Patterns', 'Watch out for', 'Related nodes'];

const DEPRECATED = 'This node is deprecated and kept only so existing projects keep working.';

export function localizeHelpText(source: string): string {
  if (!source || getUiLocale() !== 'ja') return source;
  return nodeHelpJa[source] ?? source;
}

export function localizeNodeDocsHtml(html: string, summary = ''): string {
  if (!html || getUiLocale() !== 'ja') return html;

  let out = html;
  const translated = summary ? nodeHelpJa[summary] : undefined;
  if (summary && translated) {
    const from = `<p class="node-docs-summary">${formatInline(summary)}</p>`;
    const to = `<p class="node-docs-summary">${formatInline(translated)}</p>`;
    out = out.replace(from, to);
  }

  for (const heading of HEADINGS) {
    out = out.split(`<h3>${heading}</h3>`).join(`<h3>${t(heading)}</h3>`);
  }

  return out
    .split(`<p class="node-docs-deprecated">${DEPRECATED}</p>`)
    .join(`<p class="node-docs-deprecated">${t(DEPRECATED)}</p>`);
}
