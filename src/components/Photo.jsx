// Photo slot. Without `src` it shows a steel-slat placeholder.
// To use a real photo: put the file in public/products and pass src="/products/name.jpg".
//   tone:  'steel' | 'gold' | 'navy'
//   ratio: 'wide' | 'standard'
export default function Photo({
  src,
  alt = '',
  tone = 'steel',
  ratio = 'standard',
  label = 'Photo à ajouter',
}) {
  const className = `photo photo-${tone} photo-${ratio}`

  if (src) {
    return <img className={className} src={src} alt={alt} />
  }

  return (
    <div className={className} role="img" aria-label={alt || label}>
      <span>{label}</span>
    </div>
  )
}
