import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X, ImageOff, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { gallery, galleryCategories, notices, text } from "@/lib/site-data";
export function GalleryContent({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (selected === null) return;
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [selected]);
  const selectedImage = selected === null ? undefined : gallery[selected];
  const filtered = gallery
    .map((g, i) => ({ ...g, index: i }))
    .filter((g) => !filter || g.category === filter)
    .slice(0, compact ? 3 : 10);
  return (
    <>
      <p className="demo-label">
        {t(
          text(
            "Illustrative placeholders — actual institute photographs will be added when supplied.",
            "প্রতীকী ছবি — প্রতিষ্ঠানের আসল ছবি পাওয়া গেলে যুক্ত করা হবে।",
          ),
        )}
      </p>
      {!compact && (
        <div className="filters">
          {galleryCategories.map((c, i) => (
            <Button
              key={c.en}
              variant={filter === i ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(i)}
              aria-pressed={filter === i}
            >
              {t(c)}
            </Button>
          ))}
        </div>
      )}
      <div className="gallery-grid mt-5">
        {filtered.map((g) => (
          <figure className="gallery-item" key={g.index}>
            <Button
              variant="ghost"
              className="gallery-open"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setSelected(g.index);
              }}
              aria-label={`${t(text("Open image", "ছবি দেখুন"))}: ${t(g.title)}`}
            >
              <img src={g.image} alt={t(g.title)} loading="lazy" />
            </Button>
            <figcaption>
              {t(g.title)}
              <small>{t(text("Illustrative photo", "প্রতীকী ছবি"))}</small>
            </figcaption>
          </figure>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="map-placeholder">
          <ImageOff />
          <p>
            {t(
              text(
                "Photographs for this category are awaiting upload.",
                "এই বিভাগের ছবি এখনও পাওয়া যায়নি।",
              ),
            )}
          </p>
        </div>
      )}
      {selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t(selectedImage.title)}
          onClick={() => setSelected(null)}
        >
          <Button
            ref={closeRef}
            variant="cyan"
            size="icon"
            className="lightbox-close"
            onClick={() => setSelected(null)}
            aria-label="Close image"
          >
            <X />
          </Button>
          <img
            src={selectedImage.image}
            alt={t(selectedImage.title)}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
export function NoticeContent() {
  const { t } = useLanguage();
  const [active, setActive] = useState<string | null>(null);
  return (
    <>
      <p className="demo-label">
        {t(
          text(
            "Editable demo notices • Published dates: To be updated",
            "সম্পাদনযোগ্য ডেমো নোটিশ • প্রকাশের তারিখ: পরে জানানো হবে",
          ),
        )}
      </p>
      <div className="notice-list mt-4">
        {notices.map((n) => (
          <article className="notice-row" key={n.id}>
            <span className="notice-category">{t(n.category)}</span>
            <div>
              <h3>{t(n.title)}</h3>
              <div className="demo-label">
                {t(
                  text(
                    "Demo content • Date to be updated",
                    "ডেমো বিষয়বস্তু • তারিখ পরে জানানো হবে",
                  ),
                )}
              </div>
              {active === n.id && <p id={`notice-${n.id}`}>{t(n.description)}</p>}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setActive(active === n.id ? null : n.id)}
              aria-expanded={active === n.id}
              aria-controls={`notice-${n.id}`}
              aria-label={`${t(text("Read more", "বিস্তারিত পড়ুন"))}: ${t(n.title)}`}
            >
              <ArrowUpRight />
            </Button>
          </article>
        ))}
      </div>
    </>
  );
}
export function ReviewContent() {
  const { t } = useLanguage();
  return (
    <div className="review-placeholder">
      <Quote className="text-secondary-foreground mb-3" size={28} />
      <p>
        {t(
          text(
            "Your learning experience belongs here.",
            "আপনার শেখার অভিজ্ঞতা এখানে তুলে ধরা হবে।",
          ),
        )}
      </p>
      <small>
        {t(
          text(
            "Student review placeholder — verified student feedback has not yet been supplied. No sample ratings or identities are presented as genuine.",
            "শিক্ষার্থীদের মতামতের জন্য নির্ধারিত স্থান — যাচাইকৃত মতামত এখনও পাওয়া যায়নি। কোনো কাল্পনিক পরিচয় বা রেটিং আসল হিসেবে দেখানো হয়নি।",
          ),
        )}
      </small>
    </div>
  );
}
