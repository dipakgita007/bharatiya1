import { Link } from "@tanstack/react-router";
import {
  Monitor,
  Code2,
  Layout,
  Calculator,
  ChartNoAxesCombined,
  Palette,
  Video,
  Film,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
  GraduationCap,
  Users,
  BookOpen,
  MapPin,
  CheckCircle2,
  Award,
  HeartHandshake,
  Laptop,
  Lightbulb,
  Plus,
  Minus,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import {
  categories,
  images,
  institute,
  faq,
  text,
  type Bilingual,
  type Course,
  whatsappUrl,
  enquiryMessage,
} from "@/lib/site-data";
export function PageBanner({
  title,
  description,
  eyebrow,
}: {
  title: Bilingual;
  description?: Bilingual;
  eyebrow?: string;
}) {
  const { t } = useLanguage();
  return (
    <section className="page-banner">
      <div className="container-site">
        <div className="breadcrumb">
          <Link to="/">{t(text("Home", "হোম"))}</Link> / {t(title)}
        </div>
        {eyebrow && (
          <div className="eyebrow">
            {eyebrow === "LEARN SOMETHING THAT MOVES YOU FORWARD"
              ? t(text(eyebrow, "এগিয়ে যাওয়ার জন্য নতুন কিছু শিখুন"))
              : eyebrow}
          </div>
        )}
        <h1>{t(title)}</h1>
        {description && <p>{t(description)}</p>}
      </div>
    </section>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: Bilingual;
  description?: Bilingual;
  action?: React.ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">
          {t(
            text(
              eyebrow,
              (
                {
                  "SKILLS FOR YOUR NEXT CHAPTER": "নতুন পথচলার জন্য দক্ষতা",
                  "THE BHARATIYA YOUTH DIFFERENCE": "ভারতীয় ইয়ুথের বিশেষত্ব",
                  "GROWING TOGETHER": "একসঙ্গে এগিয়ে চলা",
                  "LEARNING IN FOCUS": "ছবিতে শিক্ষার জগৎ",
                  "STUDENT VOICES": "শিক্ষার্থীদের কথা",
                  "STAY IN THE KNOW": "সর্বশেষ খবর জানুন",
                  "LET’S TALK ABOUT YOUR FUTURE": "আপনার ভবিষ্যৎ নিয়ে কথা বলুন",
                  "OUR PURPOSE": "আমাদের উদ্দেশ্য",
                  "OUR TEACHING APPROACH": "আমাদের শিক্ষাপদ্ধতি",
                } as Record<string, string>
              )[eyebrow] || eyebrow,
            ),
          )}
        </div>
        <h2>{t(title)}</h2>
        {description && <p className="section-intro">{t(description)}</p>}
      </div>
      {action}
    </div>
  );
}
export function Stats() {
  const { t } = useLanguage();
  const values = [
    { icon: GraduationCap, value: "3", label: text("Years of Experience", "বছরের অভিজ্ঞতা") },
    { icon: Users, value: "200", label: text("Students Trained", "প্রশিক্ষিত শিক্ষার্থী") },
    { icon: BookOpen, value: "9", label: text("Professional Courses", "পেশাদার কোর্স") },
    {
      icon: MapPin,
      value: text("Uluberia", "উলুবেড়িয়া"),
      label: text("Learn close to home", "আপনার কাছেই শেখার সুযোগ"),
    },
  ];
  return (
    <div className="stats-strip">
      <div className="container-site stats-inner">
        {values.map((s, i) => (
          <div className="stat" key={i}>
            <s.icon />
            <div>
              <strong>{typeof s.value === "string" ? s.value : t(s.value)}</strong>
              <small>{t(s.label)}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
const icons = {
  computer: Monitor,
  code: Code2,
  layout: Layout,
  calculator: Calculator,
  chart: ChartNoAxesCombined,
  palette: Palette,
  video: Video,
  film: Film,
  sparkles: Sparkles,
};
export function CourseCard({ course: c }: { course: Course }) {
  const { t } = useLanguage();
  const Icon = icons[c.icon as keyof typeof icons] || Monitor;
  return (
    <article className="course-card">
      <div
        className={`course-visual ${c.slug === "graphic-design" ? "photo" : c.category === 5 ? "dark" : ""}`}
      >
        {c.slug === "graphic-design" ? (
          <img
            src={images.design}
            alt={t(
              text("Illustrative graphic design learning", "গ্রাফিক ডিজাইন শিক্ষার প্রতীকী ছবি"),
            )}
            loading="lazy"
          />
        ) : (
          <>
            <div className="visual-word">{c.visual}</div>
            <Icon />
          </>
        )}
      </div>
      <div className="course-body">
        <span className="course-category">
          {t(categories[c.category] ?? categories[0] ?? text("Courses", "কোর্স"))}
        </span>
        <h3>{t(c.title)}</h3>
        <p>{t(c.description)}</p>
        <div className="course-topics">{c.topics.slice(0, 2).map(t).join(" • ")}</div>
        <div className="course-actions">
          <Button asChild variant="link" className="px-0">
            <Link to="/courses/$slug" params={{ slug: c.slug }}>
              {t(text("View Details", "বিস্তারিত দেখুন"))}
              <ArrowUpRight />
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="icon"
            aria-label={`${t(text("Enquire on WhatsApp", "হোয়াটসঅ্যাপে জানুন"))}: ${t(c.title)}`}
          >
            <a
              href={whatsappUrl(enquiryMessage(c.title.en))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="text-success" />
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
export function Features() {
  const { t } = useLanguage();
  const features = [
    {
      icon: Laptop,
      title: text("Practical Based Learning", "হাতে-কলমে শিক্ষা"),
      desc: text(
        "Real skills, real practice. Learn by doing, not just reading.",
        "শুধু পড়া নয়, নিজে অনুশীলন করে বাস্তব দক্ষতা অর্জন করুন।",
      ),
    },
    {
      icon: GraduationCap,
      title: text("Experienced Teachers", "অভিজ্ঞ শিক্ষক"),
      desc: text(
        "Friendly guidance at every step of your learning journey.",
        "শেখার প্রতিটি ধাপে বন্ধুত্বপূর্ণ নির্দেশনা ও সহায়তা।",
      ),
    },
    {
      icon: HeartHandshake,
      title: text("Affordable Course Fees", "সাশ্রয়ী কোর্স ফি"),
      desc: text(
        "Quality learning that is accessible. Contact us for current fees.",
        "সবার জন্য মানসম্মত শিক্ষা। বর্তমান ফি জানতে যোগাযোগ করুন।",
      ),
    },
    {
      icon: Award,
      title: text("Certificate Provided", "শংসাপত্র প্রদান"),
      desc: text(
        "Celebrate your learning with a course completion certificate.",
        "কোর্স সম্পূর্ণ করার শংসাপত্র দিয়ে শেখার স্বীকৃতি।",
      ),
    },
    {
      icon: Users,
      title: text("Individual Attention", "ব্যক্তিগত যত্ন"),
      desc: text(
        "Space to ask, explore and learn at your own pace.",
        "প্রশ্ন করুন, নতুন কিছু জানুন ও নিজের গতিতে শিখুন।",
      ),
    },
    {
      icon: Lightbulb,
      title: text("Modern Computer Education", "আধুনিক কম্পিউটার শিক্ষা"),
      desc: text(
        "Build tomorrow’s skills with today’s digital tools.",
        "আজকের ডিজিটাল টুল দিয়ে আগামী দিনের দক্ষতা গড়ুন।",
      ),
    },
  ];
  return (
    <div className="feature-grid">
      {features.map((f) => (
        <article className="feature" key={f.title.en}>
          <f.icon size={29} />
          <h3>{t(f.title)}</h3>
          <p>{t(f.desc)}</p>
        </article>
      ))}
    </div>
  );
}
export function FAQ() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  return (
    <div>
      {faq.map(([q, a], i) => (
        <div className="faq-item" key={q.en}>
          <Button
            variant="ghost"
            className="faq-button"
            onClick={() => setActive(active === i ? null : i)}
            aria-expanded={active === i}
            aria-controls={`faq-${i}`}
          >
            {t(q)}
            {active === i ? <Minus /> : <Plus />}
          </Button>
          {active === i && (
            <p className="faq-answer" id={`faq-${i}`}>
              {t(a)}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
export function AboutContent() {
  const { t } = useLanguage();
  return (
    <div className="about-grid">
      <div>
        <img
          className="about-photo"
          src={images.design}
          alt={t(
            text("Illustrative digital design classroom", "ডিজিটাল ডিজাইন ক্লাসের প্রতীকী ছবি"),
          )}
          loading="lazy"
        />
        <p className="demo-label">
          {t(
            text(
              "Illustrative image • Not an institute photograph",
              "প্রতীকী ছবি • প্রতিষ্ঠানের আসল ছবি নয়",
            ),
          )}
        </p>
      </div>
      <div>
        <div className="eyebrow">
          {t(text("A PLACE TO LEARN. A PATH TO GROW.", "শেখার সুযোগ। এগিয়ে যাওয়ার পথ।"))}
        </div>
        <h2>
          {t(
            text(
              "Small steps. Big digital possibilities.",
              "ছোট ছোট পদক্ষেপে বড় ডিজিটাল সম্ভাবনা।",
            ),
          )}
        </h2>
        <p className="section-intro">
          {t(
            text(
              "Empowering students through digital education. At Bharatiya Youth Computer Center, we combine practical learning, personal guidance and modern technology to help you build skills that matter.",
              "ডিজিটাল শিক্ষার মাধ্যমে ছাত্রছাত্রীদের স্বনির্ভর করে তোলাই আমাদের লক্ষ্য। ভারতীয় ইয়ুথ কম্পিউটার সেন্টারে ব্যবহারিক শিক্ষা, ব্যক্তিগত নির্দেশনা ও আধুনিক প্রযুক্তির মাধ্যমে গুরুত্বপূর্ণ দক্ষতা গড়ে তুলুন।",
            ),
          )}
        </p>
        <div className="about-list">
          {[
            text("Hands-on training", "হাতে-কলমে প্রশিক্ষণ"),
            text("Student-first approach", "শিক্ষার্থী-কেন্দ্রিক পদ্ধতি"),
            text("Career-focused skills", "কর্মজীবনের উপযোগী দক্ষতা"),
            text("Modern AI learning", "আধুনিক এআই শিক্ষা"),
          ].map((x) => (
            <span key={x.en}>
              <CheckCircle2 />
              {t(x)}
            </span>
          ))}
        </div>
        <Button asChild variant="outline">
          <Link to="/about">
            {t(text("Meet Our Institute", "প্রতিষ্ঠান সম্পর্কে জানুন"))}
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
