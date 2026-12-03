import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/common";
import { ReviewContent } from "@/components/site/content";
import { AdmissionCTA, WhatsApp } from "@/components/site/shell";
import { useLanguage } from "@/components/site/language";
import { text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/reviews")({
  head: () =>
    pageHead(
      "Student Reviews",
      "A place for verified student learning experiences at Bharatiya Youth Computer Center. Genuine reviews are awaiting submission.",
    ),
  component: Reviews,
});
function Reviews() {
  const { t } = useLanguage();
  return (
    <>
      <PageBanner
        title={text("Student voices. Real journeys.", "শিক্ষার্থীদের কথা। বাস্তব অভিজ্ঞতা।")}
        description={text(
          "Verified reviews will be published when supplied. No fabricated testimonials, ratings or student identities.",
          "যাচাইকৃত মতামত পাওয়ার পর প্রকাশিত হবে। কোনো কাল্পনিক মতামত, রেটিং বা পরিচয় ব্যবহার করা হয়নি।",
        )}
      />
      <section className="section">
        <div className="container-site">
          <ReviewContent />
          <div className="mt-6">
            <WhatsApp>{t(text("Share feedback", "মতামত জানান"))}</WhatsApp>
          </div>
        </div>
      </section>
      <AdmissionCTA />
    </>
  );
}
