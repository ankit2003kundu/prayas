import React from "react";

export default function GrayscaleImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  ...rest
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[var(--radius)] ink-border bg-black/5 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={[
          "h-full w-full object-cover",
          "transition-[filter,transform] duration-300 ease-out",
          "grayscale contrast-[1.05]",
          "hover:grayscale-0 hover:scale-[1.01]",
          "focus-visible:grayscale-0",
          "motion-reduce:transition-none motion-reduce:hover:scale-100",
          imgClassName,
        ].join(" ")}
        {...rest}
      />
    </figure>
  );
}
