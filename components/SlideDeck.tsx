import type { Slide } from "@/data/slides";

type SlideDeckProps = {
  slides: Slide[];
};

export function SlideDeck({ slides }: SlideDeckProps) {
  return (
    <div className="slide-viewer">
      {slides.map((slide) => (
        <article key={slide.id} className="slide">
          <header>
            {slide.tag ? <span className="tag">{slide.tag}</span> : null}
            <h2>{slide.title}</h2>
            {slide.subtitle ? <p>{slide.subtitle}</p> : null}
          </header>

          <div className="grid-2">
            {slide.sections.map((section) => (
              <section key={section.heading}>
                <h3>{section.heading}</h3>
                <ul>
                  {section.items.map((item, index) => (
                    <li key={`${section.heading}-${index}`}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {slide.notes && slide.notes.length > 0 ? (
            <footer>
              <h3>Presenter Notes</h3>
              <ul>
                {slide.notes.map((note, index) => (
                  <li key={`${slide.id}-notes-${index}`}>{note}</li>
                ))}
              </ul>
            </footer>
          ) : null}
        </article>
      ))}
    </div>
  );
}
