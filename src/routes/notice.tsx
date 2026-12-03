import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/common";
import { NoticeContent } from "@/components/site/content";
import { text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/notice")({
  head: () =>
    pageHead(
      "Notice Board",
      "Admission, course, class, examination and special training notices for Bharatiya Youth Computer Center. Current entries are clearly marked demo content.",
    ),
  component: Notice,
});
function Notice() {
  return (
    <>
      <PageBanner
        title={text("Notice Board", "নোটিশ বোর্ড")}
        description={text(
          "Admission updates, courses, classes and examination announcements. The entries below are editable demo notices.",
          "ভর্তি, কোর্স, ক্লাস ও পরীক্ষার ঘোষণা। নিচের নোটিশগুলি সম্পাদনযোগ্য ডেমো বিষয়বস্তু।",
        )}
      />
      <section className="section">
        <div className="container-site">
          <NoticeContent />
        </div>
      </section>
    </>
  );
}
