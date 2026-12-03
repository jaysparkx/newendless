// Static, lazily loaded photo with an optional caption on a dark gradient.
export default function Photo({ src, alt, caption, className = "", imgClassName = "" }) {
  return (
    <figure className={`relative overflow-hidden rounded-2xl bg-neutral-200 ${className}`}>
      <img
        src={`/images/oil/${src}.webp`}
        alt={alt ?? caption ?? ""}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 text-sm font-normal text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
