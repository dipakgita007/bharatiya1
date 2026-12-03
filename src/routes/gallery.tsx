import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/common";
import { GalleryContent } from "@/components/site/content";
import { AdmissionCTA } from "@/components/site/shell";
import { text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Learning Gallery",
      "Browse illustrative computer training and creative learning images. Actual Bharatiya Youth Computer Center photographs are awaiting upload.",
    ),
  component: Gallery,
});
function Gallery() {
  return (
    <>
      <PageBanner
        title={text("Learning, in focus.", "ছবিতে শেখার জগৎ।")}
        description={text(
          "Classes, creativity and digital possibilities. Illustrative images until actual institute photographs are supplied.",
          "ক্লাস, সৃজনশীলতা ও ডিজিটাল সম্ভাবনা। প্রতিষ্ঠানের ছবি পাওয়া পর্যন্ত প্রতীকী ছবি।",
        )}
      />
      <section className="section">
        <div className="container-site">
          <GalleryContent />
        </div>
      </section>
      <AdmissionCTA />
    </>
  );
}
