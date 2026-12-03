import { createFileRoute } from "@tanstack/react-router";
import {
  AboutContent,
  Features,
  PageBanner,
  Stats,
  SectionHeading,
} from "@/components/site/common";
import { AdmissionCTA } from "@/components/site/shell";
import { useLanguage } from "@/components/site/language";
import { text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Our Institute",
      "Meet Bharatiya Youth Computer Center in Uluberia: practical computer learning, digital education and student-first guidance.",
    ),
  component: About,
});
function About() {
  const { t } = useLanguage();
  return (
    <>
      <PageBanner
        title={text(
          "Empowering students through digital education.",
          "ডিজিটাল শিক্ষায় স্বনির্ভরতার পথে।",
        )}
        description={text(
          "BHARATIYA YOUTH COMPUTER CENTER • Uluberia, Howrah",
          "ভারতীয় ইয়ুথ কম্পিউটার সেন্টার • উলুবেড়িয়া, হাওড়া",
        )}
      />
      <section className="section">
        <div className="container-site">
          <AboutContent />
        </div>
      </section>
      <Stats />
      <section className="section section-muted">
        <div className="container-site">
          <SectionHeading
            eyebrow="OUR PURPOSE"
            title={text(
              "Skills that open new possibilities.",
              "নতুন সম্ভাবনা তৈরি করে এমন দক্ষতা।",
            )}
          />
          <div className="about-grid">
            {[
              {
                title: text("Our Mission", "আমাদের লক্ষ্য"),
                copy: text(
                  "Make practical computer education and modern digital skills accessible to students in our community through hands-on training and personal guidance.",
                  "হাতে-কলমে প্রশিক্ষণ ও ব্যক্তিগত সহায়তার মাধ্যমে আমাদের এলাকার শিক্ষার্থীদের কাছে কম্পিউটার শিক্ষা ও আধুনিক দক্ষতা পৌঁছে দেওয়া।",
                ),
              },
              {
                title: text("Our Vision", "আমাদের স্বপ্ন"),
                copy: text(
                  "A confident, digitally empowered community where learners can create, work and grow with technology.",
                  "আত্মবিশ্বাসী, ডিজিটাল দক্ষতাসম্পন্ন সমাজ, যেখানে শিক্ষার্থীরা প্রযুক্তির সঙ্গে সৃষ্টি, কাজ ও উন্নতি করতে পারে।",
                ),
              },
            ].map((x) => (
              <div key={x.title.en}>
                <h3>{t(x.title)}</h3>
                <p className="section-intro">{t(x.copy)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="OUR TEACHING APPROACH"
            title={text("Practice. Explore. Build confidence.", "অনুশীলন। অনুসন্ধান। আত্মবিশ্বাস।")}
          />
          <Features />
        </div>
      </section>
      <AdmissionCTA />
    </>
  );
}
