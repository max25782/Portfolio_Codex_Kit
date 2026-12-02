import Image from 'next/image';
import { type CaseImage } from '@/content/alumin-media';

export function CaseImages({ slug, images }: { slug: string; images: CaseImage[] }) {
  return <div className="case-images">
    {images.map(({ file, width, height, title, alt, caption }) => {
      const src = `/images/projects/${slug}/${file}.webp`;
      return <figure key={file} className="case-image">
        <a href={src} target="_blank" rel="noopener" aria-label={'Open full-size image of ' + title + ' in a new tab'}>
          <Image src={src} width={width} height={height} alt={alt}
            sizes="(max-width: 767px) 92vw, 380px" />
        </a>
        <figcaption><strong>{title}</strong><span>{caption}</span></figcaption>
      </figure>;
    })}
  </div>;
}
