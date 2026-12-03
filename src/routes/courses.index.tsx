import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PageBanner, CourseCard } from "@/components/site/common";
import { useLanguage } from "@/components/site/language";
import { AdmissionCTA } from "@/components/site/shell";
import { courses, categories, text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/courses/")({
  head: () =>
    pageHead(
      "Our 9 Professional Courses",
      "Explore Basic Computer, IT, DTP, Tally GST, Advanced Excel, Canva AI design, YouTube, video editing and digital skills courses.",
    ),
  component: Courses,
});
function Courses() {
  const { t } = useLanguage();
  const [category, setCategory] = useState(0);
  return (
    <>
      <PageBanner
        eyebrow="LEARN SOMETHING THAT MOVES YOU FORWARD"
        title={text("One new skill. Endless possibilities.", "একটি নতুন দক্ষতা। অসীম সম্ভাবনা।")}
        description={text(
          "Explore 9 professional courses. Choose your starting point, and build from there.",
          "৯টি পেশাদার কোর্স দেখুন। আপনার শুরুটা বেছে নিন, তারপর এগিয়ে চলুন।",
        )}
      />
      <section className="section">
        <div className="container-site">
          <div className="filters">
            {categories.map((c, i) => (
              <Button
                key={c.en}
                variant={category === i ? "default" : "outline"}
                onClick={() => setCategory(i)}
                aria-pressed={category === i}
              >
                {t(c)}
              </Button>
            ))}
          </div>
          <div className="course-grid">
            {courses
              .filter((c) => !category || c.category === category)
              .map((c) => (
                <CourseCard course={c} key={c.slug} />
              ))}
          </div>
          <p className="form-note">
            {t(
              text(
                "Course fees and duration: To be updated. Please enquire for confirmed details.",
                "কোর্স ফি ও সময়কাল: পরে জানানো হবে। নিশ্চিত তথ্যের জন্য যোগাযোগ করুন।",
              ),
            )}
          </p>
        </div>
      </section>
      <AdmissionCTA />
    </>
  );
}
