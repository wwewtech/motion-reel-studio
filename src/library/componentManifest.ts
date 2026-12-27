import type { Locale } from '../i18n';
import { localize } from '../i18n/localize';
import { rewriteAssetUrls } from './assetUrl';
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
  const localized =
    locale === 'ru'
      ? meta
      : {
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
  // Copied/downloaded snippets must point at assets served under the current
  // deployment base (e.g. the GitHub Pages project path).
  return {
    ...localized,
    description: rewriteAssetUrls(localized.description),
    snippet: rewriteAssetUrls(localized.snippet),
    props: localized.props.map((prop) => ({
      ...prop,
      description: rewriteAssetUrls(prop.description),
    })),
  };
}

/** The manifest as copied or downloaded from the library in the current language. */
export function buildLocalizedAgentComponentManifest(locale: Locale): AgentComponentManifest {
  const base = buildAgentComponentManifest();
  const roles =
    locale === 'ru'
      ? base.roles
      : (Object.fromEntries(
          Object.entries(base.roles).map(([role, label]) => [role, localize(locale, label)]),
        ) as AgentComponentManifest['roles']);
  return {
    ...base,
    roles,
    components: base.components.map((meta) => localizeComponentMeta(meta, locale)),
  };
}

/** A single-component brief for an agent, following the current language. */
export function buildLocalizedAgentComponentSpec(meta: AgentComponentMeta, locale: Locale): string {
  if (locale === 'ru') return rewriteAssetUrls(buildSingleComponentAgentSpec(meta));
  return rewriteAssetUrls(
    buildSingleComponentAgentSpec(
      localizeComponentMeta(meta, locale),
      localize(locale, SCENE_ROLE_LABELS[meta.role]),
    ),
  );
}
