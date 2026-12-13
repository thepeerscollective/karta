import { img } from '@/lib/base';

export default function Img({ n, alt, ratio, eager, className = '', pos }: { n: string; alt: string; ratio?: string; eager?: boolean; className?: string; pos?: string }) {
  return (
    <figure className={`ph ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <img src={img(n)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" style={pos ? { objectPosition: pos } : undefined} />
    </figure>
  );
}
