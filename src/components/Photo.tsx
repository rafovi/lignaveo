import { photo } from "@/lib/asset";

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** «Дверцята»: фото відкривається, як фасад на петлі, коли потрапляє на екран */
  hinge?: boolean | "left" | "right";
  ratio?: string;
};

/** Фото з двома розмірами (720 / 1600 px). */
export function Photo({ name, alt, sizes = "(max-width: 767px) 100vw, 50vw", className, priority, hinge, ratio }: Props) {
  const p = photo(name);
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={p.s}
      srcSet={`${p.s} 720w, ${p.l} ${p.w}w`}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
  if (!hinge) {
    return (
      <span className={`photo${className ? " " + className : ""}`} style={ratio ? { aspectRatio: ratio } : undefined}>
        {img}
      </span>
    );
  }
  const side = hinge === "right" ? "right" : "left";
  return (
    <span
      className={`photo hinge hinge--${side}${className ? " " + className : ""}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      data-reveal=""
    >
      {img}
      <span className="hinge__door" aria-hidden="true" />
    </span>
  );
}
