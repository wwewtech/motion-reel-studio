import type { Locale } from '../i18n';
import { localize } from '../i18n/localize';
import {
  buildAgentComponentManifest,
  buildSingleComponentAgentSpec,
  type AgentComponentManifest,
  type AgentComponentMeta,
  SCENE_ROLE_LABELS,
} from './componentRegistry';

/**
 * The registry keeps its metadata in Russian; the English overlay translates
 * each field. The copied/downloaded agent manifest and single-component spec
 * follow the language selected in the studio, while the static manifest under
 * `public/assets/` stays the canonical Russian source.
 */
export function localizeComponentMeta(
  meta: AgentComponentMeta,
  locale: Locale,
): AgentComponentMeta {
  if (locale === 'ru') return meta;
  return {
    ...meta,
    title: localize(locale, meta.title),
    description: localize(locale, meta.description),
    whenToUse: localize(locale, meta.whenToUse),
    avoidWhen: localize(locale, meta.avoidWhen),
    snippet: localize(locale, meta.snippet),
    tags: meta.tags.map((tag) => localize(locale, tag)),
    props: meta.props.map((prop) => ({
      ...prop,
      description: localize(locale, prop.description),
    })),
  };
}

/** The manifest as copied or downloaded from the library in the current language. */
export function buildLocalizedAgentComponentManifest(locale: Locale): AgentComponentManifest {
  const base = buildAgentComponentManifest();
  if (locale === 'ru') return base;
  const roles = Object.fromEntries(
    Object.entries(base.roles).map(([role, label]) => [role, localize(locale, label)]),
  ) as AgentComponentManifest['roles'];
  return {
    ...base,
    roles,
    components: base.components.map((meta) => localizeComponentMeta(meta, locale)),
  };
}

/** A single-component brief for an agent, following the current language. */
export function buildLocalizedAgentComponentSpec(meta: AgentComponentMeta, locale: Locale): string {
  if (locale === 'ru') return buildSingleComponentAgentSpec(meta);
  return buildSingleComponentAgentSpec(
    localizeComponentMeta(meta, locale),
    localize(locale, SCENE_ROLE_LABELS[meta.role]),
  );
}
