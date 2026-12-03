// Photo slot. Without `src` it shows a steel-slat placeholder.
// To use a real photo: put a compressed .webp or .jpg in public/products and pass
// src="/products/name.webp". Aim for under 150 KB per photo.
//   tone:    'steel' | 'gold' | 'navy'
//   ratio:   'wide' | 'standard'
//   loading: 'lazy' (default) | 'eager' (use for the photo at the top of a page)
export default function Photo({
  src,
  alt = '',
  tone = 'steel',
  ratio = 'standard',
  loading = 'lazy',
  label = 'Photo à ajouter',
}) {
  const className = `photo photo-${tone} photo-${ratio}`

  if (src) {
    return (
      <img
        className={className}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
      />
    )
  }

  return (
    <div className={className} role="img" aria-label={alt || label}>
      <span>{label}</span>
    </div>
  )
}
