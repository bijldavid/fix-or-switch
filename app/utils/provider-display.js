export const defaultBanner = '/images/bedrijf-placeholder.svg'

export const formatDistance = distanceKm => `${distanceKm.toLocaleString('nl-NL')} km`
export const formatRating = rating => rating.toFixed(1).replace('.', ',')
export const formatRatingCount = count => count.toLocaleString('nl-NL') + '+'

export function starIcon(rating, position) {
    const score = Math.round(rating * 2) / 2
    if (score >= position) return 'tabler:star-filled'
    return score === position - 0.5 ? 'tabler:star-half-filled' : 'tabler:star'
}
