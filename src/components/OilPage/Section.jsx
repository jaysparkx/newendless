export const GUTTER = "px-4 sm:px-6 md:px-7 lg:px-8 xl:px-16";

export function Eyebrow({ children, dark = false }) {
  return (
    <p className={`text-sm uppercase tracking-widest font-semibold ${dark ? "text-main" : "text-secondary"}`}>
      {children}
    </p>
  );
}

export function Checks({ items, dark = false }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 font-normal leading-relaxed ${dark ? "text-white/80" : "text-black/75"}`}>
          <span
            className={`mt-1 grid h-5 w-5 shrink-0 place-content-center rounded-full text-xs ${
              dark ? "bg-main text-black" : "bg-secondary text-white"
            }`}
            aria-hidden="true"
          >
            ✓
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
