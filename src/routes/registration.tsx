import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/common";
import { EnquiryForm, FormAside } from "@/components/site/forms";
import { text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/registration")({
  head: () =>
    pageHead(
      "Student Registration Enquiry",
      "Share your student and contact information with Bharatiya Youth Computer Center via WhatsApp. No permanent registration is claimed.",
    ),
  component: Registration,
});
function Registration() {
  return (
    <>
      <PageBanner
        title={text("Student Registration", "ছাত্রছাত্রী রেজিস্ট্রেশন")}
        description={text(
          "Share your details with the institute through WhatsApp. Registration is confirmed by the institute, not this website.",
          "হোয়াটসঅ্যাপে আপনার তথ্য প্রতিষ্ঠানে পাঠান। রেজিস্ট্রেশন প্রতিষ্ঠান নিশ্চিত করবে, এই ওয়েবসাইট নয়।",
        )}
      />
      <section className="section">
        <div className="container-site form-layout">
          <EnquiryForm mode="registration" />
          <FormAside />
        </div>
      </section>
    </>
  );
}
