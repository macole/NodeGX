/**
 * Japanese for the node-help pane.
 *
 * The catalog stays English: tests, the docs site and the authoring loop read
 * that text as the canonical sentence. This module only rewrites what the
 * editor draws, and only after the locale is Japanese. A missing line stays
 * English rather than blocking the pane.
 */
import { getUiLocale, t } from '@noodl-core-ui/i18n';

import { enrichedNode } from '../validation/enrichedCatalog';
import { formatInline, renderHtml, type NodeDocsContent, type NodePortDocs } from './nodeDocs';
import { nodeHelpBodyJa } from './nodeHelpBodyJa';
import { nodeHelpJa } from './nodeHelpJa';
import { nodePortHelpJa } from './nodePortHelpJa';

function fromTable(table: Record<string, string> | undefined, source: string): string | undefined {
  if (!table || typeof table !== 'object') return undefined;
  const hit = table[source];
  return typeof hit === 'string' ? hit : undefined;
}

function translateHelp(source: string): string {
  if (!source) return source;
  return fromTable(nodeHelpBodyJa, source) ?? fromTable(nodeHelpJa, source) ?? source;
}

function translatePort(source: string): string {
  if (!source) return source;
  return fromTable(nodePortHelpJa, source) ?? source;
}

export function localizeHelpText(source: string): string {
  if (!source || getUiLocale() !== 'ja') return source;
  return fromTable(nodeHelpJa, source) ?? source;
}

export function localizePortHelpText(source: string | undefined): string | undefined {
  if (!source || getUiLocale() !== 'ja') return source;
  return fromTable(nodePortHelpJa, source) ?? source;
}

function jaCondition(text: string): string {
  return text
    .replace(/\bis not set\b/g, 'が未設定')
    .replace(/\bis not ([^,]+?)(?=,| and | or |$)/g, 'が $1 ではない')
    .replace(/\bis on\b/g, 'がオン')
    .replace(/\bis off\b/g, 'がオフ')
    .replace(/\bis\b/g, 'が')
    .replace(/, or /g, '、または ')
    .replace(/\bor\b/g, 'または')
    .replace(/\band\b/g, 'かつ');
}

/** Japanese for a generated gate sentence. Tests keep the English source. */
export function localizeGateSentence(source: string | undefined): string | undefined {
  if (!source || getUiLocale() !== 'ja') return source;

  const patterns: Array<[RegExp, (label: string, condition: string) => string]> = [
    [/^(.*) applies only when (.*)\.$/, (label, condition) => `${label} は、${jaCondition(condition)} のときだけ使えます。`],
    [/^(.*) applies once (.*)\.$/, (label, condition) => `${label} は、${jaCondition(condition)} になると使えます。`],
    [/^(.*) applies when (.*)\.$/, (label, condition) => `${label} は、${jaCondition(condition)} のときに使えます。`],
    [/^(.*) apply only when (.*)\.$/, (label, condition) => `${label} は、${jaCondition(condition)} のときだけ使えます。`],
    [/^(.*) apply once (.*)\.$/, (label, condition) => `${label} は、${jaCondition(condition)} になると使えます。`],
    [/^(.*) apply when (.*)\.$/, (label, condition) => `${label} は、${jaCondition(condition)} のときに使えます。`]
  ];

  const switched = source.match(/^(.*) (?:are|is) switched off by (.*)\.$/);
  if (switched) return `${switched[1]} は、${switched[2]} でオフになっています。`;

  for (const [pattern, render] of patterns) {
    const match = source.match(pattern);
    if (match) return render(match[1].replace(/ and /g, ' と '), match[2]);
  }
  return source;
}

export function localizeGateAction(source: string): string {
  if (getUiLocale() !== 'ja') return source;
  if (source === 'Turn on') return 'オンにする';
  if (source.startsWith('Show ')) return `${source.slice(5)} を表示`;
  if (source.startsWith('Go to ')) return `${source.slice(6)} へ移動`;
  return source;
}

export function localizeNodeDocs(docs: NodeDocsContent): string {
  if (getUiLocale() !== 'ja') return docs.html;

  const relatedDisplayNames = docs.relatedNodes.map(
    (related) => enrichedNode(related)?.displayName ?? related
  );

  return renderHtml(
    {
      summary: translateHelp(docs.summary),
      description: translateHelp(docs.description),
      whenToUse: translateHelp(docs.whenToUse),
      runtimeBehavior: docs.runtimeBehavior ? translateHelp(docs.runtimeBehavior) : docs.runtimeBehavior,
      patterns: docs.patterns.map(translateHelp),
      antiPatterns: docs.antiPatterns.map(translateHelp)
    },
    {
      isDeprecated: docs.isDeprecated,
      relatedDisplayNames,
      deprecatedNotice: t('This node is deprecated and kept only so existing projects keep working.'),
      headings: {
        whenToUse: t('When to use it'),
        runtimeBehavior: t('Ports at runtime'),
        patterns: t('Patterns'),
        antiPatterns: t('Watch out for'),
        relatedNodes: t('Related nodes')
      }
    }
  );
}

/** Kept so older call sites that only have HTML still compile. */
export function localizeNodeDocsHtml(html: string, summary = ''): string {
  if (!html || getUiLocale() !== 'ja') return html;

  let out = html;
  const translated = summary ? fromTable(nodeHelpJa, summary) : undefined;
  if (summary && translated) {
    const from = `<p class="node-docs-summary">${formatInline(summary)}</p>`;
    const to = `<p class="node-docs-summary">${formatInline(translated)}</p>`;
    out = out.replace(from, to);
  }

  return out;
}

function paragraph(text: string): string {
  return `<p>${formatInline(text)}</p>`;
}

export function localizePortDocs(typeName: string | undefined, docs: NodePortDocs): NodePortDocs {
  if (!typeName || getUiLocale() !== 'ja') return docs;

  const node = enrichedNode(typeName);
  if (!node) return docs;

  const enrichmentPorts = node.enrichment?.ports ?? {};

  const collect = (ports: Array<{ name: string; description?: string }> | undefined) => {
    const out: Record<string, string> = {};
    for (const port of ports ?? []) {
      const description = typeof port.description === 'string' ? port.description.trim() : '';
      const added = (enrichmentPorts[port.name] ?? '').trim();

      const parts: string[] = [];
      if (description) parts.push(paragraph(translatePort(description)));
      if (added && added !== description) parts.push(paragraph(translatePort(added)));

      if (parts.length) out[port.name] = parts.join('');
    }
    return out;
  };

  return {
    inputs: collect(node.inputs),
    outputs: collect(node.outputs)
  };
}
