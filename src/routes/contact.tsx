import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/common";
import { ContactContent } from "@/components/site/forms";
import { text, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Us",
      "Contact Bharatiya Youth Computer Center, Uluberia, Howrah. Call 9231557711 or WhatsApp 8777624467 for courses and admission.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageBanner
        title={text("Let’s talk about your future.", "আপনার ভবিষ্যৎ নিয়ে কথা বলুন।")}
        description={text(
          "Visit us in Uluberia, call or send a WhatsApp message. We’re happy to help you take your next step.",
          "উলুবেড়িয়ায় আসুন, ফোন করুন অথবা হোয়াটসঅ্যাপ পাঠান। আপনার পরবর্তী পদক্ষেপে আমরা সাহায্য করব।",
        )}
      />
      <section className="section">
        <div className="container-site">
          <ContactContent />
        </div>
      </section>
    </>
  );
}
