export default function BrandMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="#1B1917" />
      <path
        d="M8 6h16v3l-2 2 2 2-2 2 2 2-2 2 2 2v3H8v-3l2-2-2-2 2-2-2-2 2-2-2-2z"
        fill="#F3ECDC"
      />
      <line x1="11" y1="12" x2="21" y2="12" stroke="#E2572B" strokeWidth="1.4" />
      <line x1="11" y1="16" x2="21" y2="16" stroke="#1B1917" strokeWidth="1.2" opacity="0.35" />
      <line x1="11" y1="20" x2="18" y2="20" stroke="#1B1917" strokeWidth="1.2" opacity="0.35" />
    </svg>
  )
}
