import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, GraduationCap, Sparkles, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/site/language";
import { AdmissionCTA } from "@/components/site/shell";
import {
  Stats,
  AboutContent,
  Features,
  CourseCard,
  SectionHeading,
  FAQ,
} from "@/components/site/common";
import { GalleryContent, NoticeContent, ReviewContent } from "@/components/site/content";
import { ContactContent } from "@/components/site/forms";
import { WaterRipples } from "@/components/site/water-ripples";
import { StarWarp } from "@/components/site/star-warp";
import { courses, images, text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Computer Education in Uluberia",
      "Learn practical computer skills, Tally, Excel, design, video editing and AI at Bharatiya Youth Computer Center, Uluberia. কম্পিউটার শিক্ষায় উজ্জ্বল ভবিষ্যৎ।",
    ),
  component: Home,
});
function Home() {
  const { t, language } = useLanguage();
  return (
    <>
      <section className="hero">
        <WaterRipples />
        <div className="container-site hero-grid">
          <div>
            <div className="eyebrow">
              {t(
                text(
                  "WELCOME TO BHARATIYA YOUTH COMPUTER CENTER",
                  "ভারতীয় ইয়ুথ কম্পিউটার সেন্টারে স্বাগত",
                ),
              )}
            </div>
            <h1>
              {language === "en" ? (
                <>
                  Build Your
                  <br />
                  Digital Future With
                  <br />
                  <em>Smart Computer</em>
                  <br />
                  Education.
                </>
              ) : (
                <>
                  স্মার্ট কম্পিউটার
                  <br />
                  শিক্ষায় গড়ুন আপনার
                  <br />
                  <em>ডিজিটাল ভবিষ্যৎ।</em>
                </>
              )}
            </h1>
            <p className="hero-sub">
              {t(
                text(
                  "আধুনিক কম্পিউটার শিক্ষায় গড়ে তুলুন আপনার উজ্জ্বল ভবিষ্যৎ",
                  "আধুনিক দক্ষতা। নতুন সম্ভাবনা। উজ্জ্বল আগামী।",
                ),
              )}
            </p>
            <p className="hero-description">
              {t(
                text(
                  "Learn Computer Skills, Professional Software, Graphic Design, Video Editing and AI Technology with practical training.",
                  "হাতে-কলমে শিখুন কম্পিউটার, পেশাদার সফটওয়্যার, গ্রাফিক ডিজাইন, ভিডিও এডিটিং ও এআই প্রযুক্তি।",
                ),
              )}
            </p>
            <div className="hero-buttons">
              <Button asChild variant="cyan" size="lg">
                <Link to="/courses">
                  {t(text("Explore Our Courses", "আমাদের কোর্স দেখুন"))}
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/admission">{t(text("Apply for Admission", "ভর্তির আবেদন করুন"))}</Link>
              </Button>
            </div>
            <div className="hero-footnote">
              <CheckCircle2 size={15} />
              {t(
                text(
                  "Practical learning. Personal guidance. Real possibilities.",
                  "ব্যবহারিক শিক্ষা। ব্যক্তিগত যত্ন। বাস্তব সম্ভাবনা।",
                ),
              )}
            </div>
          </div>
          <div className="hero-media">
            <img
              className="hero-photo"
              src={images.learning}
              alt={t(
                text(
                  "Illustrative Indian students learning computers with an instructor",
                  "শিক্ষকের সঙ্গে কম্পিউটার শেখা ভারতীয় শিক্ষার্থীদের প্রতীকী ছবি",
                ),
              )}
              fetchPriority="high"
            />
            <div className="floating-label first">
              <Sparkles />
              <div>
                <strong>{t(text("Future-ready skills", "ভবিষ্যতের উপযোগী দক্ষতা"))}</strong>
                <small>
                  {t(text("AI • Design • Digital Learning", "এআই • ডিজাইন • ডিজিটাল শিক্ষা"))}
                </small>
              </div>
            </div>
            <div className="floating-label second">
              <GraduationCap />
              <div>
                <strong>{t(text("Learn by doing", "হাতে-কলমে শিখুন"))}</strong>
                <small>
                  {t(
                    text(
                      "Practical skills. Lasting confidence.",
                      "বাস্তব দক্ষতা। স্থায়ী আত্মবিশ্বাস।",
                    ),
                  )}
                </small>
              </div>
            </div>
            <span className="media-note">{t(text("Illustrative image", "প্রতীকী ছবি"))}</span>
          </div>
        </div>
      </section>
      <Stats />
      <section className="section">
        <div className="container-site">
          <AboutContent />
        </div>
      </section>
      <section className="section course-warp">
        <StarWarp />
        <div className="container-site">
          <SectionHeading
            eyebrow="SKILLS FOR YOUR NEXT CHAPTER"
            title={text("Find the right course for you.", "আপনার জন্য সঠিক কোর্স বেছে নিন।")}
            description={text(
              "From your first click to your next creative breakthrough — start here.",
              "কম্পিউটারের প্রথম পাঠ থেকে সৃজনশীলতার নতুন দিগন্ত — শুরু এখানেই।",
            )}
            action={
              <Button asChild variant="outline">
                <Link to="/courses">
                  {t(text("All 9 Courses", "সব ৯টি কোর্স"))}
                  <ArrowUpRight />
                </Link>
              </Button>
            }
          />
          <div className="course-grid">
            {courses.map((c) => (
              <CourseCard course={c} key={c.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="THE BHARATIYA YOUTH DIFFERENCE"
            title={text(
              "More than classes. A better way to learn.",
              "শুধু ক্লাস নয়। শেখার এক নতুন অভিজ্ঞতা।",
            )}
          />
          <Features />
        </div>
      </section>
      <section className="section technology">
        <div className="container-site about-grid">
          <div>
            <div className="eyebrow">
              {t(text("LEARN. CREATE. STAY AHEAD.", "শিখুন। সৃষ্টি করুন। এগিয়ে থাকুন।"))}
            </div>
            <h2>
              {t(text("Learn tomorrow’s technology today.", "আগামী দিনের প্রযুক্তি শিখুন আজই।"))}
            </h2>
            <p className="section-intro">
              {t(
                text(
                  "Meet the tools shaping a new digital world. Turn your ideas into designs, videos and smarter ways of working.",
                  "নতুন ডিজিটাল বিশ্ব গড়ে তোলা টুলগুলির সঙ্গে পরিচিত হন। আপনার ভাবনাকে ডিজাইন, ভিডিও ও স্মার্ট কাজে রূপ দিন।",
                ),
              )}
            </p>
            <div className="technology-tags">
              {[
                text("Artificial Intelligence", "কৃত্রিম বুদ্ধিমত্তা"),
                text("Canva Pro", "ক্যানভা প্রো"),
                text("AI Graphic Design", "এআই গ্রাফিক ডিজাইন"),
                text("YouTube Automation", "ইউটিউব অটোমেশন"),
                text("Video Editing", "ভিডিও এডিটিং"),
                text("Digital Productivity", "ডিজিটাল প্রোডাক্টিভিটি"),
              ].map((x) => (
                <span key={x.en}>{t(x)}</span>
              ))}
            </div>
            <Button asChild variant="cyan" className="mt-6">
              <Link to="/courses/$slug" params={{ slug: "ai-digital-skills" }}>
                {t(text("Explore AI Learning", "এআই শিক্ষা দেখুন"))}
                <Sparkles />
              </Link>
            </Button>
          </div>
          <div>
            <img
              className="about-photo"
              src={images.design}
              alt={t(
                text(
                  "Illustrative creative digital learning",
                  "সৃজনশীল ডিজিটাল শিক্ষার প্রতীকী ছবি",
                ),
              )}
              loading="lazy"
            />
            <small>
              {t(
                text(
                  "Illustrative image • Not an institute photograph",
                  "প্রতীকী ছবি • প্রতিষ্ঠানের আসল ছবি নয়",
                ),
              )}
            </small>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="GROWING TOGETHER"
            title={text("A journey built on learning.", "শিক্ষার মাধ্যমে এগিয়ে চলার পথ।")}
          />
        </div>
        <Stats />
      </section>
      <section className="section section-muted">
        <div className="container-site">
          <SectionHeading
            eyebrow="LEARNING IN FOCUS"
            title={text("A glimpse into digital learning.", "ডিজিটাল শিক্ষার এক ঝলক।")}
            action={
              <Button asChild variant="outline">
                <Link to="/gallery">
                  {t(text("View Gallery", "গ্যালারি দেখুন"))}
                  <ArrowUpRight />
                </Link>
              </Button>
            }
          />
          <GalleryContent compact />
        </div>
      </section>
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="STUDENT VOICES"
            title={text(
              "Every learning journey matters.",
              "প্রতিটি শিক্ষার্থীর পথচলা গুরুত্বপূর্ণ।",
            )}
          />
          <ReviewContent />
          <Button asChild variant="link" className="mt-4 px-0">
            <Link to="/reviews">
              {t(text("Student Reviews", "শিক্ষার্থীদের মতামত"))}
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container-site">
          <SectionHeading
            eyebrow="STAY IN THE KNOW"
            title={text("Latest notices & updates.", "সর্বশেষ নোটিশ ও আপডেট।")}
            action={
              <Button asChild variant="outline">
                <Link to="/notice">
                  {t(text("Notice Board", "নোটিশ বোর্ড"))}
                  <ArrowUpRight />
                </Link>
              </Button>
            }
          />
          <NoticeContent />
        </div>
      </section>
      <section className="section">
        <div className="container-site faq-grid">
          <div>
            <div className="eyebrow">
              {t(text("YOUR QUESTIONS, ANSWERED", "আপনার প্রশ্নের উত্তর"))}
            </div>
            <h2>
              {t(
                text(
                  "A little clarity before your first class.",
                  "প্রথম ক্লাসের আগে কিছু প্রশ্নের উত্তর।",
                ),
              )}
            </h2>
            <p className="section-intro">
              {t(
                text(
                  "Have something else in mind? We’re just a message away.",
                  "আরও কিছু জানতে চান? একটি বার্তায় আমাদের সঙ্গে যোগাযোগ করুন।",
                ),
              )}
            </p>
            <Monitor className="text-secondary-foreground mt-6" size={40} />
          </div>
          <FAQ />
        </div>
      </section>
      <AdmissionCTA />
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="LET’S TALK ABOUT YOUR FUTURE"
            title={text("Visit. Call. Start a conversation.", "আসুন। ফোন করুন। কথা বলুন।")}
          />
          <ContactContent />
        </div>
      </section>
    </>
  );
}
