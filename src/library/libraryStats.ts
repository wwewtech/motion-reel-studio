/**
 * Counts shown in the library header before any section has loaded.
 *
 * The icon catalogue and the logo-history dataset together weigh ~1.5 MB, so
 * the library shell must not import them just to print "1 925 брендов",
 * "3 832 варианта", "609 эпох" and so on. `libraryStats.test.ts` imports the
 * real data and fails if these numbers drift.
 */
export const LIBRARY_STATS = {
  icons: 1925,
  iconVariants: 3832,
  iconsWithHistory: 292,
  logoHistories: 195,
  logoEras: 609,
  leaders: 101,
  components: 49,
} as const;
