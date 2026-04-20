import { IoMdStar, IoMdStarHalf, IoMdStarOutline } from 'react-icons/io'

export default function RatingStars({ rate = 0, count, size = 18 }) {
  const r = Math.min(5, Math.max(0, Number(rate) || 0))
  const fullStars = Math.floor(r)
  const halfStar = r - fullStars >= 0.5 ? 1 : 0
  const emptyStars = 5 - fullStars - halfStar
  const label =
    count != null
      ? `${r.toFixed(1)} out of 5 stars, ${count} reviews`
      : `${r.toFixed(1)} out of 5 stars`

  return (
    <span className="rating-stars" title={label} aria-label={label}>
      {Array.from({ length: fullStars }, (_, i) => (
        <IoMdStar key={`f-${i}`} size={size} aria-hidden />
      ))}
      {halfStar ? <IoMdStarHalf key="h" size={size} aria-hidden /> : null}
      {Array.from({ length: emptyStars }, (_, i) => (
        <IoMdStarOutline key={`e-${i}`} size={size} aria-hidden />
      ))}
    </span>
  )
}
