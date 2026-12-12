import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  /** Use the alternate (light grey) background. */
  alt?: boolean;
  children: ReactNode;
};

/** A page section with an anchor id and an h2 heading. */
export default function Section({ id, title, alt = false, children }: Props) {
  return (
    <section id={id} className={alt ? "section section-alt" : "section"}>
      <div className="container">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
