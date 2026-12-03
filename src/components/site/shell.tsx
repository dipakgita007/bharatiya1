import { Link } from "@tanstack/react-router";
import { MapPin, Phone, MessageCircle, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { courses, institute, text, whatsappUrl, enquiryMessage } from "@/lib/site-data";
export function Brand() {
  const { t } = useLanguage();
  return (
    <Link to="/" className="brand" aria-label={institute.name}>
      <strong>BHARATIYA YOUTH</strong>
      <span>COMPUTER CENTER</span>
      <small>
        {t(text("COMPUTER EDUCATION • DIGITAL SKILLS", "কম্পিউটার শিক্ষা • ডিজিটাল দক্ষতা"))}
      </small>
    </Link>
  );
}
const nav = [
  { to: "/", label: text("Home", "হোম") },
  { to: "/about", label: text("About", "আমাদের সম্পর্কে") },
  { to: "/courses", label: text("Courses", "কোর্স") },
  { to: "/gallery", label: text("Gallery", "গ্যালারি") },
  { to: "/notice", label: text("Notice", "নোটিশ") },
  { to: "/contact", label: text("Contact", "যোগাযোগ") },
] as const;
export function Header() {
  const { t, language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="container-site topbar-inner">
          <span className="topbar-location flex items-center gap-2">
            <MapPin size={12} />
            {t(institute.location)}
          </span>
          <span>
            {t(
              text(
                "Your future starts with the right skills.",
                "সঠিক দক্ষতা থেকেই আপনার ভবিষ্যতের শুরু।",
              ),
            )}
          </span>
          <a href="tel:+919231557711" className="flex items-center gap-2">
            <Phone size={11} />
            9231557711
          </a>
        </div>
      </div>
      <header className="site-header">
        <div className="container-site header-inner">
          <Brand />
          <nav
            aria-label={t(text("Main navigation", "প্রধান নেভিগেশন"))}
            className={`nav-links ${open ? "open" : ""}`}
          >
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {t(n.label)}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
              aria-label="Switch language"
            >
              {language === "bn" ? "EN" : "বাংলা"}
              <span className="text-muted-foreground">↔</span>
            </Button>
            <Button asChild variant="cyan" className="header-admission">
              <Link to="/admission">
                {t(text("Admission", "ভর্তি হন"))}
                <ArrowUpRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="header-whatsapp"
              aria-label="WhatsApp"
            >
              <a href={whatsappUrl(enquiryMessage())} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-toggle"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}
export function WhatsApp({
  course,
  children,
  variant = "whatsapp",
}: {
  course?: string;
  children?: React.ReactNode;
  variant?: "whatsapp" | "outline" | "ghost" | "cyan";
}) {
  const { t } = useLanguage();
  return (
    <Button asChild variant={variant}>
      <a href={whatsappUrl(enquiryMessage(course))} target="_blank" rel="noopener noreferrer">
        <MessageCircle />
        {children || t(text("Chat on WhatsApp", "হোয়াটসঅ্যাপ করুন"))}
      </a>
    </Button>
  );
}
export function AdmissionCTA() {
  const { t } = useLanguage();
  return (
    <section className="cta-band">
      <div className="container-site cta-inner">
        <div>
          <h2>
            {t(text("Your digital future starts here.", "আপনার ডিজিটাল ভবিষ্যতের শুরু এখানেই।"))}
          </h2>
          <p>
            {t(
              text(
                "Start your digital learning journey today!",
                "আজই ভর্তি হন এবং নিজের দক্ষতা গড়ে তুলুন।",
              ),
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="cyan" size="lg">
            <Link to="/admission">
              {t(text("Apply for Admission", "ভর্তির আবেদন করুন"))}
              <ArrowUpRight />
            </Link>
          </Button>
          <WhatsApp variant="outline" />
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  const { t } = useLanguage();
  return (
    <>
      <footer className="site-footer">
        <div className="container-site">
          <div className="footer-grid">
            <div>
              <Brand />
              <p>
                {t(
                  text(
                    "Practical computer education. Modern digital skills. A brighter future — right here in Uluberia.",
                    "ব্যবহারিক কম্পিউটার শিক্ষা। আধুনিক ডিজিটাল দক্ষতা। উলুবেড়িয়াতেই উজ্জ্বল ভবিষ্যতের প্রস্তুতি।",
                  ),
                )}
              </p>
              <a href={institute.facebook} target="_blank" rel="noopener noreferrer">
                Facebook ↗
              </a>
            </div>
            <div>
              <h4>{t(text("Quick Links", "প্রয়োজনীয় লিঙ্ক"))}</h4>
              {nav.map((n) => (
                <Link key={n.to} to={n.to}>
                  {t(n.label)}
                </Link>
              ))}
              <Link to="/admission">{t(text("Online Admission", "অনলাইন ভর্তি"))}</Link>
              <Link to="/registration">
                {t(text("Student Registration", "ছাত্রছাত্রী রেজিস্ট্রেশন"))}
              </Link>
              <Link to="/reviews">{t(text("Student Reviews", "শিক্ষার্থীদের মতামত"))}</Link>
            </div>
            <div>
              <h4>{t(text("Our Courses", "আমাদের কোর্স"))}</h4>
              {courses.map((c) => (
                <Link to="/courses/$slug" params={{ slug: c.slug }} key={c.slug}>
                  {t(c.title)}
                </Link>
              ))}
            </div>
            <div>
              <h4>{t(text("Get in Touch", "যোগাযোগ করুন"))}</h4>
              <p>{t(institute.location)}</p>
              <a href="tel:+919231557711">{t(text("Call", "ফোন"))}: 9231557711</a>
              <a href={whatsappUrl(enquiryMessage())}>WhatsApp: 8777624467</a>
              <p className="mt-5">
                {t(text("Learn locally. Think globally.", "কাছে শিখুন। বিশ্বজুড়ে এগিয়ে যান।"))}
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © 2026 BHARATIYA YOUTH COMPUTER CENTER.{" "}
              {t(text("All Rights Reserved.", "সমস্ত অধিকার সংরক্ষিত।"))}
            </span>
            <span>
              {t(text("Made for a brighter digital future.", "উজ্জ্বল ডিজিটাল ভবিষ্যতের জন্য।"))}
            </span>
          </div>
        </div>
      </footer>
      <Button asChild variant="whatsapp" className="whatsapp-float" aria-label="Chat on WhatsApp">
        <a href={whatsappUrl(enquiryMessage())} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={26} />
        </a>
      </Button>
      <div className="mobile-cta">
        <Button asChild variant="cyan">
          <Link to="/admission">
            {t(text("Admission", "ভর্তি হন"))}
            <ArrowUpRight />
          </Link>
        </Button>
        <WhatsApp />
      </div>
    </>
  );
}
