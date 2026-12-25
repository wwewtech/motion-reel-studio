import React, { createContext, useContext } from 'react';
import type { Locale, StringKey, TranslateVars } from '../i18n';
import { translate } from '../i18n';

export interface LocaleContextValue {
  locale: Locale;
  t: (key: StringKey, vars?: TranslateVars) => string;
  onChangeLocale: (locale: Locale) => void;
}

/** Defaults to Russian so a component rendered outside the provider still shows text. */
export const LocaleContext = createContext<LocaleContextValue>({
  locale: 'ru',
  t: (key, vars) => translate('ru', key, vars),
  onChangeLocale: () => {},
});

/** Current interface language and its translator. */
export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}

export function LocaleProvider({
  value,
  children,
}: {
  value: LocaleContextValue;
  children: React.ReactNode;
}) {
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
