const persianDigits = '۰۱۲۳۴۵۶۷۸۹'

// "16:00" -> "۱۶:۰۰"
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)] ?? digit)
}

// 360000 -> "۳۶۰٬۰۰۰"
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('fa-IR').format(value)
}

// Used to compare what the user typed with train names.
export function normalizeText(value: string): string {
  return value
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200C/g, '')
    .replace(/[۰-۹]/g, (digit) => String(persianDigits.indexOf(digit)))
    .trim()
    .toLowerCase()
}
