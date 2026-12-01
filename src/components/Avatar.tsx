interface AvatarProps {
  name: string;
  /** Path under public/. Without it nothing renders: the page has no placeholder portrait. */
  photoSrc?: string;
  /** Sets the size. */
  className?: string;
}

export function Avatar({ name, photoSrc, className = "" }: AvatarProps) {
  if (!photoSrc) return null;
  // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
  return <img src={photoSrc} alt={`Photo of ${name}`} width={600} height={600} className={className} />;
}
