import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/common";
import { EnquiryForm, FormAside } from "@/components/site/forms";
import { text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/admission")({
  head: () =>
    pageHead(
      "Online Admission Enquiry",
      "Apply for a computer course at Bharatiya Youth Computer Center through a validated WhatsApp admission enquiry.",
    ),
  component: Admission,
});
function Admission() {
  return (
    <>
      <PageBanner
        title={text("Your next chapter starts here.", "আপনার নতুন পথচলার শুরু এখানেই।")}
        description={text(
          "Online Admission • BHARATIYA YOUTH COMPUTER CENTER",
          "অনলাইন ভর্তি • ভারতীয় ইয়ুথ কম্পিউটার সেন্টার",
        )}
      />
      <section className="section">
        <div className="container-site form-layout">
          <EnquiryForm />
          <FormAside />
        </div>
      </section>
    </>
  );
}
