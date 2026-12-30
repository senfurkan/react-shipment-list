/** Makes search text comparable, also for people without a Turkish keyboard. */
export function normalizeText(text: string): string {
  return (
    text
      .trim()
      .toLocaleLowerCase('tr')
      // Dotless ı has no diacritic to strip, so it needs its own rule.
      .replaceAll('ı', 'i')
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
  )
}
