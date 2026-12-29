// Leeg betekent onbekend. Alleen een ingevulde nul telt als gratis.
export function parsePaidCents(value) {
    const input = value.trim()
    if (!input) return null
    if (!/^\d+([,.]\d{1,2})?$/.test(input)) return NaN
    const [euros, cents = ''] = input.split(/[,.]/)
    const total = Number(euros + cents.padEnd(2, '0'))
    return Number.isSafeInteger(total) ? total : NaN
}
