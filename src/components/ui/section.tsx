import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 py-20 sm:py-24 lg:py-32 ${className}`}
    >
      <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}

export default Section;
