import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageBanner } from "@/components/site/common";
import { useLanguage } from "@/components/site/language";
import { WhatsApp, AdmissionCTA } from "@/components/site/shell";
import { courses, categories, text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const c = courses.find((c) => c.slug === params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title.en || "Course unavailable",
      loaderData?.description.en || "This course could not be found.",
    ),
  component: CourseDetails,
});
function CourseDetails() {
  const c = Route.useLoaderData();
  const { t } = useLanguage();
  return (
    <>
      <PageBanner
        title={c.title}
        description={c.description}
        eyebrow={t(categories[c.category] ?? text("Courses", "কোর্স"))}
      />
      <section className="section">
        <div className="container-site detail-grid">
          <div>
            <h2>{t(text("Course Overview", "কোর্সের সংক্ষিপ্ত পরিচয়"))}</h2>
            <p>{t(c.description)}</p>
            <h2>{t(text("What You Will Learn", "আপনি যা শিখবেন"))}</h2>
            <ul className="list-none p-0">
              {c.topics.map((topic) => (
                <li key={topic.en} className="flex items-center gap-3">
                  <CheckCircle2 className="text-success" size={18} />
                  {t(topic)}
                </li>
              ))}
            </ul>
            <h2>{t(text("Course Highlights", "কোর্সের বিশেষ বৈশিষ্ট্য"))}</h2>
            <p>
              {t(
                text(
                  "Practical learning, experienced guidance, individual attention and a certificate on course completion. Contact us to confirm the detailed syllabus and completion requirements.",
                  "ব্যবহারিক শিক্ষা, অভিজ্ঞ নির্দেশনা, ব্যক্তিগত যত্ন ও কোর্স সম্পূর্ণ করার শংসাপত্র। বিস্তারিত পাঠক্রম ও সম্পূর্ণ করার শর্ত জানতে যোগাযোগ করুন।",
                ),
              )}
            </p>
            <h2>{t(text("Practical Training", "ব্যবহারিক প্রশিক্ষণ"))}</h2>
            <p>
              {t(
                text(
                  "Apply what you learn through guided exercises and relevant hands-on projects. Build confidence one practical task at a time.",
                  "নির্দেশিত অনুশীলন ও প্রাসঙ্গিক প্রজেক্টের মাধ্যমে শেখা বিষয় কাজে লাগান। প্রতিটি কাজের সঙ্গে আত্মবিশ্বাস গড়ে তুলুন।",
                ),
              )}
            </p>
          </div>
          <aside className="detail-aside">
            <h3>{t(text("Your next step", "আপনার পরবর্তী পদক্ষেপ"))}</h3>
            <p>
              <strong>{t(text("Course Duration", "কোর্সের সময়কাল"))}</strong>
              <br />
              {t(text("[To Be Updated]", "[পরে জানানো হবে]"))}
            </p>
            <p>
              <strong>{t(text("Course Fees", "কোর্স ফি"))}</strong>
              <br />
              {t(text("[To Be Updated]", "[পরে জানানো হবে]"))}
            </p>
            <WhatsApp course={c.title.en} />
            <Button asChild variant="cyan" className="mt-4 w-full">
              <Link to="/admission">
                {t(text("Admission Enquiry", "ভর্তির অনুসন্ধান"))}
                <ArrowUpRight />
              </Link>
            </Button>
          </aside>
        </div>
      </section>
      <AdmissionCTA />
    </>
  );
}
