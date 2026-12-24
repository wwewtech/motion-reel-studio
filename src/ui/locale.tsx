import React, { createContext, useContext } from 'react';
import type { Locale, StringKey } from '../i18n';
import { translate } from '../i18n';

interface LocaleContextValue {
  locale: Locale;
  t: (key: StringKey) => string;
  onChangeLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'ru',
  t: (key) => translate('ru', key),
  onChangeLocale: () => {},
});

export function LocaleProvider({
  value,
  children,
}: {
  value: LocaleContextValue;
  children: React.ReactNode;
}) {
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/** Current interface language and its translator. */
export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
