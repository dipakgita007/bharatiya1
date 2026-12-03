import { describe, expect, it } from "vitest";
import { courses, institute, whatsappUrl, formMessage } from "@/lib/site-data";
describe("Verified institute rules", () => {
  it("uses the official WhatsApp destination", () => {
    expect(new URL(whatsappUrl("hello")).pathname).toBe("/918777624467");
  });
  it("uses the official call number", () => {
    expect(institute.phone).toBe("9231557711");
  });
  it("shows exactly nine named professional courses", () => {
    expect(courses.map((c) => c.title.en)).toEqual([
      "Basic Computer",
      "Diploma in IT",
      "DTP (Desktop Publishing)",
      "Tally with GST",
      "Advanced Excel",
      "Graphic Design with Canva Pro & AI",
      "YouTube Automation",
      "Video Editing",
      "AI Tools & Digital Skills",
    ]);
  });
  it("preserves the verified years of experience", () => {
    expect(institute.years).toBe(3);
  });
  it("preserves the verified students trained", () => {
    expect(institute.students).toBe(200);
  });
  it("encodes entered admission details into WhatsApp without losing Bengali text", () => {
    const msg = formMessage("Admission Enquiry", {
      "Student Full Name": "দীপক মণ্ডল",
      "Mobile Number": "9231557711",
      "Selected Course": "Advanced Excel",
    });
    expect(new URL(whatsappUrl(msg)).searchParams.get("text")).toContain(
      "Student Full Name: দীপক মণ্ডল",
    );
    expect(msg).toContain("Selected Course: Advanced Excel");
  });
});
