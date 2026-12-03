import { useEffect, useState } from "react";
import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { WhatsApp } from "./shell";
import {
  courses,
  institute,
  text,
  formMessage,
  whatsappUrl,
  type Bilingual,
} from "@/lib/site-data";
type Field = {
  key: string;
  label: Bilingual;
  type?: string;
  required?: boolean;
  full?: boolean;
  options?: Bilingual[];
};
const name: Field = {
  key: "Student Full Name",
  label: text("Student Full Name", "শিক্ষার্থীর পুরো নাম"),
  required: true,
};
const mobile: Field = {
  key: "Mobile Number",
  label: text("Mobile Number", "মোবাইল নম্বর"),
  type: "tel",
  required: true,
};
const course: Field = {
  key: "Selected Course",
  label: text("Select Course", "কোর্স নির্বাচন করুন"),
  type: "select",
  options: courses.map((c) => c.title),
  required: true,
};
const address: Field = {
  key: "Full Address",
  label: text("Full Address", "সম্পূর্ণ ঠিকানা"),
  type: "textarea",
  required: true,
  full: true,
};
const fields: Field[] = [
  name,
  { key: "Father's Name", label: text("Father’s Name", "বাবার নাম"), required: true },
  { key: "Mother's Name", label: text("Mother’s Name", "মায়ের নাম"), required: true },
  { key: "Date of Birth", label: text("Date of Birth", "জন্মতারিখ"), type: "date", required: true },
  {
    key: "Gender",
    label: text("Gender", "লিঙ্গ"),
    type: "select",
    options: [
      text("Female", "মহিলা"),
      text("Male", "পুরুষ"),
      text("Other", "অন্যান্য"),
      text("Prefer not to say", "জানাতে চাই না"),
    ],
    required: true,
  },
  mobile,
  {
    key: "WhatsApp Number",
    label: text("WhatsApp Number", "হোয়াটসঅ্যাপ নম্বর"),
    type: "tel",
    required: true,
  },
  { key: "Email Address", label: text("Email Address", "ইমেল ঠিকানা"), type: "email" },
  address,
  {
    key: "Educational Qualification",
    label: text("Educational Qualification", "শিক্ষাগত যোগ্যতা"),
    required: true,
  },
  course,
  {
    key: "Preferred Batch",
    label: text("Preferred Batch", "পছন্দের ব্যাচ"),
    type: "select",
    options: [
      text("Morning (enquiry)", "সকাল (অনুসন্ধান)"),
      text("Afternoon (enquiry)", "দুপুর (অনুসন্ধান)"),
      text("Evening (enquiry)", "সন্ধ্যা (অনুসন্ধান)"),
      text("Please advise", "জানিয়ে দিন"),
    ],
  },
  { key: "Message", label: text("Message", "বার্তা"), type: "textarea", full: true },
];
export function EnquiryForm({
  mode = "admission",
}: {
  mode?: "admission" | "registration" | "contact";
}) {
  const { t } = useLanguage();
  const [feedback, setFeedback] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [photoError, setPhotoError] = useState("");
  useEffect(() => {
    if (!photo) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);
  const selectedFields =
    mode === "contact"
      ? [
          { ...name, key: "Name", label: text("Your Name", "আপনার নাম") },
          mobile,
          { key: "Email Address", label: text("Email Address", "ইমেল ঠিকানা"), type: "email" },
          {
            key: "Message",
            label: text("Your Message", "আপনার বার্তা"),
            type: "textarea",
            full: true,
            required: true,
          },
        ]
      : mode === "registration"
        ? [
            name,
            {
              key: "Date of Birth",
              label: text("Date of Birth", "জন্মতারিখ"),
              type: "date",
              required: true,
            },
            mobile,
            {
              key: "WhatsApp Number",
              label: text("WhatsApp Number", "হোয়াটসঅ্যাপ নম্বর"),
              type: "tel",
              required: true,
            },
            { key: "Email Address", label: text("Email Address", "ইমেল ঠিকানা"), type: "email" },
            address,
            course,
            {
              key: "Registration Date",
              label: text("Registration Date", "রেজিস্ট্রেশনের তারিখ"),
              type: "date",
              required: true,
            },
          ]
        : fields;
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (photoError) return;
    const values: Record<string, string> = {};
    new FormData(e.currentTarget).forEach((v, k) => {
      if (typeof v === "string") values[k] = v;
    });
    if (photo) values["Photo"] = `${photo.name} — attach separately in WhatsApp`;
    const type =
      mode === "admission"
        ? "Admission Enquiry / ভর্তির অনুসন্ধান"
        : mode === "registration"
          ? "Student Registration Enquiry / রেজিস্ট্রেশনের অনুসন্ধান"
          : "Contact Enquiry / যোগাযোগ";
    window.open(whatsappUrl(formMessage(type, values)), "_blank", "noopener,noreferrer");
    setFeedback(true);
  }
  return (
    <form onSubmit={submit}>
      <div className="form-grid">
        {selectedFields.map((f) => (
          <label key={f.key} className={`form-field ${f.full ? "full" : ""}`}>
            {t(f.label)}
            {f.required ? " *" : ""}
            {f.type === "select" ? (
              <select name={f.key} required={f.required} defaultValue="">
                <option value="" disabled>
                  {t(text("Please select", "নির্বাচন করুন"))}
                </option>
                {f.options?.map((o) => (
                  <option value={o.en} key={o.en}>
                    {t(o)}
                  </option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea name={f.key} required={f.required} maxLength={1500} />
            ) : (
              <input
                name={f.key}
                type={f.type || "text"}
                required={f.required}
                maxLength={f.type === "tel" ? 10 : 150}
                pattern={f.type === "tel" ? "[6-9][0-9]{9}" : undefined}
                title={
                  f.type === "tel"
                    ? t(
                        text(
                          "Enter a valid 10-digit Indian mobile number",
                          "সঠিক ১০ সংখ্যার ভারতীয় মোবাইল নম্বর দিন",
                        ),
                      )
                    : undefined
                }
              />
            )}
          </label>
        ))}
        {mode === "registration" && (
          <label className="form-field full">
            {t(text("Student Photo (optional)", "শিক্ষার্থীর ছবি (ঐচ্ছিক)"))}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (
                  f &&
                  (!["image/jpeg", "image/png", "image/webp"].includes(f.type) ||
                    f.size > 5 * 1024 * 1024)
                ) {
                  setPhotoError(
                    t(
                      text(
                        "Choose a JPG, PNG or WebP under 5 MB.",
                        "৫ এমবির কম JPG, PNG বা WebP ছবি দিন।",
                      ),
                    ),
                  );
                  setPhoto(null);
                } else {
                  setPhotoError("");
                  setPhoto(f || null);
                }
              }}
            />
            {preview && (
              <img
                className="photo-preview"
                src={preview}
                alt={t(text("Student photo preview", "শিক্ষার্থীর ছবির প্রিভিউ"))}
              />
            )}
            <small>
              {t(
                text(
                  "Preview only. Attach your photo manually in WhatsApp after opening the message.",
                  "শুধু প্রিভিউ। বার্তা খোলার পর হোয়াটসঅ্যাপে ছবিটি আলাদাভাবে যুক্ত করুন।",
                ),
              )}
            </small>
            {photoError && (
              <span role="alert" className="text-destructive">
                {photoError}
              </span>
            )}
          </label>
        )}
      </div>
      <p className="form-note">
        {t(
          text(
            "* Required fields. This opens a prepared WhatsApp message. Please press Send there. No information is permanently stored by this website.",
            "* আবশ্যক তথ্য। পূরণ করার পর তৈরি বার্তা হোয়াটসঅ্যাপে খুলবে। সেখানে Send চাপুন। এই ওয়েবসাইটে কোনো তথ্য স্থায়ীভাবে সংরক্ষিত হয় না।",
          ),
        )}
      </p>
      <Button type="submit" variant="cyan" size="lg">
        <MessageCircle />
        {t(
          mode === "registration"
            ? text("Submit Registration via WhatsApp", "হোয়াটসঅ্যাপে রেজিস্ট্রেশনের বার্তা পাঠান")
            : text("Continue to WhatsApp", "হোয়াটসঅ্যাপে পাঠান"),
        )}
        <ArrowUpRight />
      </Button>
      {feedback && (
        <p className="form-feedback" role="status">
          {t(
            text(
              "Your WhatsApp message is ready. Send it there to contact the institute. This is an enquiry, not confirmed admission or registration.",
              "আপনার হোয়াটসঅ্যাপ বার্তা তৈরি। প্রতিষ্ঠানে যোগাযোগ করতে সেখানে পাঠান। এটি অনুসন্ধান, নিশ্চিত ভর্তি বা রেজিস্ট্রেশন নয়।",
            ),
          )}
        </p>
      )}
    </form>
  );
}
export function FormAside() {
  const { t } = useLanguage();
  return (
    <aside className="form-aside">
      <h3>{t(text("Let’s find your next step.", "আপনার পরবর্তী পদক্ষেপ খুঁজে নিন।"))}</h3>
      <p>
        {t(
          text(
            "Ask us about course fees, duration, batch availability and admission requirements. We’ll help you choose.",
            "কোর্স ফি, সময়কাল, ব্যাচ ও ভর্তির প্রয়োজনীয় তথ্য জানতে যোগাযোগ করুন। আমরা বেছে নিতে সাহায্য করব।",
          ),
        )}
      </p>
      <WhatsApp />
      <a className="flex items-center gap-2 mt-5 text-primary" href="tel:+919231557711">
        <Phone size={16} />
        9231557711
      </a>
      <p className="mt-5">{t(institute.location)}</p>
      <p>
        {t(
          text(
            "Batch preferences are requests only; the institute will confirm available schedules.",
            "পছন্দের ব্যাচ শুধু অনুরোধ; সময়সূচি প্রতিষ্ঠান নিশ্চিত করবে।",
          ),
        )}
      </p>
    </aside>
  );
}
export function ContactContent() {
  const { t } = useLanguage();
  return (
    <>
      <div className="form-layout">
        <div>
          <h3>{institute.name}</h3>
          <p className="section-intro">{t(institute.location)}</p>
          <div className="contact-links">
            <Button asChild variant="outline">
              <a href="tel:+919231557711">
                <Phone />
                9231557711
              </a>
            </Button>
            <WhatsApp />
            <Button asChild variant="ghost">
              <a href={institute.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
                <ArrowUpRight />
              </a>
            </Button>
          </div>
          <EnquiryForm mode="contact" />
        </div>
        <FormAside />
      </div>
      <div className="map-placeholder">
        <MapPin />
        <strong>{t(institute.location)}</strong>
        <p>
          {t(
            text(
              "Map location to be added once the exact address is supplied. Contact us for directions.",
              "সঠিক ঠিকানা পাওয়ার পর মানচিত্র যুক্ত করা হবে। পথ জানতে যোগাযোগ করুন।",
            ),
          )}
        </p>
      </div>
    </>
  );
}
