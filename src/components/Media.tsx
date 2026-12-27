import { useState } from 'react'

type MediaProps = {
  src: string
  alt: string
  width: number
  height: number
  priority?: boolean
  className?: string
  caption?: string
  imgClassName?: string
  srcSet?: string
  sizes?: string
}

export function Media({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
  caption,
  imgClassName = '',
  srcSet,
  sizes,
}: MediaProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <figure className={className}>
        <div
          role="img"
          aria-label={alt}
          className="flex w-full items-center justify-center border border-line bg-paper-raised px-6 py-10 text-center font-mono text-xs leading-relaxed text-steel-600"
          style={{ aspectRatio: `${width} / ${height}` }}
        >
          [FOTO: {alt}]
        </div>
        {caption ? <figcaption className="mt-2 text-xs leading-[1.5] text-steel-600">{caption}</figcaption> : null}
      </figure>
    )
  }

  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        srcSet={srcSet}
        sizes={sizes}
        onError={() => setFailed(true)}
        className={`block w-full ${imgClassName}`.trim()}
      />
      {caption ? <figcaption className="mt-2 text-xs leading-[1.5] text-steel-600">{caption}</figcaption> : null}
    </figure>
  )
}
