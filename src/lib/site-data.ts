import learning from "@/assets/computer-learning.png.asset.json";
import design from "@/assets/design-learning.png.asset.json";
export type Language = "bn" | "en";
export type Bilingual = { bn: string; en: string };
export const text = (en: string, bn: string): Bilingual => ({ en, bn });
export const institute = {
  name: "BHARATIYA YOUTH COMPUTER CENTER",
  phone: "9231557711",
  whatsapp: "8777624467",
  facebook: "https://www.facebook.com/BharatiyaYouth007",
  location: text("Uluberia, Howrah, West Bengal, India", "উলুবেড়িয়া, হাওড়া, পশ্চিমবঙ্গ, ভারত"),
  years: 3,
  students: 200,
};
export const images = { learning: learning.url, design: design.url };
export const categories = [
  text("All Courses", "সব কোর্স"),
  text("Computer Fundamentals", "কম্পিউটার ফান্ডামেন্টালস"),
  text("Office & Accounting", "অফিস ও অ্যাকাউন্টিং"),
  text("Graphic Design", "গ্রাফিক ডিজাইন"),
  text("Video Editing", "ভিডিও এডিটিং"),
  text("AI & Digital Skills", "এআই ও ডিজিটাল স্কিলস"),
];
export const courses = [
  {
    slug: "basic-computer",
    title: text("Basic Computer", "বেসিক কম্পিউটার"),
    category: 1,
    icon: "computer",
    visual: "COMPUTER",
    description: text(
      "Your first step into the digital world. Build confidence with everyday computer skills.",
      "ডিজিটাল জগতে আপনার প্রথম পদক্ষেপ। দৈনন্দিন কম্পিউটার ব্যবহারে আত্মবিশ্বাস গড়ে তুলুন।",
    ),
    topics: [
      text("Computer fundamentals", "কম্পিউটারের প্রাথমিক ধারণা"),
      text("Windows & file management", "উইন্ডোজ ও ফাইল ম্যানেজমেন্ট"),
      text("MS Office & internet", "এমএস অফিস ও ইন্টারনেট"),
    ],
  },
  {
    slug: "diploma-in-it",
    title: text("Diploma in IT", "ডিপ্লোমা ইন আইটি"),
    category: 1,
    icon: "code",
    visual: "IT",
    description: text(
      "A strong foundation in information technology with hands-on office and digital skills.",
      "হাতে-কলমে অফিস ও ডিজিটাল দক্ষতার মাধ্যমে তথ্যপ্রযুক্তিতে মজবুত ভিত্তি।",
    ),
    topics: [
      text("IT fundamentals", "আইটির প্রাথমিক ধারণা"),
      text("Office applications", "অফিস অ্যাপ্লিকেশন"),
      text("Digital workflows", "ডিজিটাল কাজের পদ্ধতি"),
    ],
  },
  {
    slug: "dtp",
    title: text("DTP (Desktop Publishing)", "ডিটিপি (ডেস্কটপ পাবলিশিং)"),
    category: 3,
    icon: "layout",
    visual: "DTP",
    description: text(
      "Bring ideas to print through professional page layouts and publishing skills.",
      "পেশাদার পেজ লেআউট ও পাবলিশিং দক্ষতার মাধ্যমে আপনার ভাবনাকে মুদ্রিত রূপ দিন।",
    ),
    topics: [
      text("Page layout", "পেজ লেআউট"),
      text("Typography & formatting", "টাইপোগ্রাফি ও ফরম্যাটিং"),
      text("Print-ready projects", "প্রিন্টের উপযোগী প্রজেক্ট"),
    ],
  },
  {
    slug: "tally-gst",
    title: text("Tally with GST", "ট্যালি উইথ জিএসটি"),
    category: 2,
    icon: "calculator",
    visual: "Tally",
    description: text(
      "Develop practical accounting skills for modern businesses and financial records.",
      "আধুনিক ব্যবসা ও আর্থিক হিসাবের জন্য ব্যবহারিক অ্যাকাউন্টিং দক্ষতা অর্জন করুন।",
    ),
    topics: [
      text("Accounting fundamentals", "অ্যাকাউন্টিংয়ের ভিত্তি"),
      text("Tally transactions", "ট্যালি লেনদেন"),
      text("GST & invoicing", "জিএসটি ও ইনভয়েসিং"),
    ],
  },
  {
    slug: "advanced-excel",
    title: text("Advanced Excel", "অ্যাডভান্সড এক্সেল"),
    category: 2,
    icon: "chart",
    visual: "Excel",
    description: text(
      "Work smarter with spreadsheets, data analysis and powerful reporting tools.",
      "স্প্রেডশিট, ডেটা বিশ্লেষণ ও রিপোর্টিং টুল দিয়ে আরও দক্ষভাবে কাজ করুন।",
    ),
    topics: [
      text("Formulas & functions", "ফর্মুলা ও ফাংশন"),
      text("Pivot tables", "পিভট টেবিল"),
      text("Data visualization", "ডেটা ভিজুয়ালাইজেশন"),
    ],
  },
  {
    slug: "graphic-design",
    title: text("Graphic Design with Canva Pro & AI", "ক্যানভা প্রো ও এআই গ্রাফিক ডিজাইন"),
    category: 3,
    icon: "palette",
    visual: "Canva",
    description: text(
      "Turn your creativity into beautiful designs with Canva Pro and intelligent tools.",
      "ক্যানভা প্রো ও বুদ্ধিমান টুল দিয়ে সৃজনশীলতাকে সুন্দর ডিজাইনে রূপ দিন।",
    ),
    topics: [
      text("Canva Pro", "ক্যানভা প্রো"),
      text("Social media design", "সোশ্যাল মিডিয়া ডিজাইন"),
      text("AI-powered creativity", "এআই-ভিত্তিক সৃজনশীলতা"),
    ],
  },
  {
    slug: "youtube-automation",
    title: text("YouTube Automation", "ইউটিউব অটোমেশন"),
    category: 5,
    icon: "video",
    visual: "YouTube",
    description: text(
      "Explore content planning, digital production and efficient channel workflows.",
      "কনটেন্ট পরিকল্পনা, ডিজিটাল প্রোডাকশন ও চ্যানেল পরিচালনার দক্ষতা শিখুন।",
    ),
    topics: [
      text("Content planning", "কনটেন্ট পরিকল্পনা"),
      text("Production workflows", "প্রোডাকশন ওয়ার্কফ্লো"),
      text("Channel management", "চ্যানেল ম্যানেজমেন্ট"),
    ],
  },
  {
    slug: "video-editing",
    title: text("Video Editing", "ভিডিও এডিটিং"),
    category: 4,
    icon: "film",
    visual: "EDIT",
    description: text(
      "Tell compelling stories through practical video editing and post-production.",
      "ব্যবহারিক ভিডিও এডিটিং ও পোস্ট-প্রোডাকশনের মাধ্যমে আকর্ষণীয় গল্প বলুন।",
    ),
    topics: [
      text("Timeline editing", "টাইমলাইন এডিটিং"),
      text("Audio & transitions", "অডিও ও ট্রানজিশন"),
      text("Export & production", "এক্সপোর্ট ও প্রোডাকশন"),
    ],
  },
  {
    slug: "ai-digital-skills",
    title: text("AI Tools & Digital Skills", "এআই টুলস ও ডিজিটাল স্কিলস"),
    category: 5,
    icon: "sparkles",
    visual: "AI",
    description: text(
      "Stay ahead with artificial intelligence, smart tools and everyday digital productivity.",
      "কৃত্রিম বুদ্ধিমত্তা, স্মার্ট টুল ও দৈনন্দিন ডিজিটাল দক্ষতায় এগিয়ে থাকুন।",
    ),
    topics: [
      text("AI tools & prompting", "এআই টুলস ও প্রম্পটিং"),
      text("Digital productivity", "ডিজিটাল প্রোডাক্টিভিটি"),
      text("Responsible AI use", "দায়িত্বশীল এআই ব্যবহার"),
    ],
  },
];
export type Course = (typeof courses)[number];
export const notices = [
  {
    id: "admission",
    title: text("Admission enquiries are welcome", "ভর্তি সংক্রান্ত অনুসন্ধানে স্বাগত"),
    category: text("Admission", "ভর্তি"),
    description: text(
      "Demo notice: contact the institute to confirm course availability, fees and batch schedules before applying.",
      "ডেমো নোটিশ: আবেদন করার আগে কোর্স, ফি ও ব্যাচের সময় নিশ্চিত করতে প্রতিষ্ঠানে যোগাযোগ করুন।",
    ),
  },
  {
    id: "ai",
    title: text("Discover AI & Digital Skills", "এআই ও ডিজিটাল স্কিলস সম্পর্কে জানুন"),
    category: text("Courses", "কোর্স"),
    description: text(
      "Demo notice: enquire about practical AI tools, Canva Pro and digital skills training. Dates will be confirmed by the institute.",
      "ডেমো নোটিশ: এআই টুলস, ক্যানভা প্রো ও ডিজিটাল প্রশিক্ষণ সম্পর্কে জানতে যোগাযোগ করুন। তারিখ প্রতিষ্ঠান নিশ্চিত করবে।",
    ),
  },
  {
    id: "classes",
    title: text("Class & examination updates", "ক্লাস ও পরীক্ষার আপডেট"),
    category: text("Class Updates", "ক্লাসের আপডেট"),
    description: text(
      "Demo notice: official class schedules, examination dates and special training announcements will be added here when supplied.",
      "ডেমো নোটিশ: অফিসিয়াল ক্লাসের সময়সূচি, পরীক্ষার তারিখ ও বিশেষ প্রশিক্ষণের ঘোষণা পাওয়ার পরে এখানে দেওয়া হবে।",
    ),
  },
];
export const galleryCategories = [
  text("All Photos", "সব ছবি"),
  text("Classes", "ক্লাস"),
  text("Students", "ছাত্রছাত্রী"),
  text("Computer Lab", "কম্পিউটার ল্যাব"),
  text("Events", "অনুষ্ঠান"),
  text("Certificates", "শংসাপত্র"),
  text("Activities", "কার্যকলাপ"),
];
export const gallery = [
  {
    image: images.learning,
    category: 1,
    title: text("Practical computer learning", "ব্যবহারিক কম্পিউটার শিক্ষা"),
  },
  { image: images.design, category: 2, title: text("Learning together", "একসঙ্গে শেখা") },
  {
    image: images.learning,
    category: 3,
    title: text("A digital learning environment", "ডিজিটাল শিক্ষার পরিবেশ"),
  },
  {
    image: images.design,
    category: 6,
    title: text("Creative design practice", "সৃজনশীল ডিজাইনের অনুশীলন"),
  },
];
export const faq: [Bilingual, Bilingual][] = [
  [
    text("Which computer courses are available?", "কোন কোন কম্পিউটার কোর্স রয়েছে?"),
    text(
      "We offer nine courses, from Basic Computer and Diploma in IT to Tally, Excel, design, video editing and AI skills.",
      "বেসিক কম্পিউটার, ডিপ্লোমা ইন আইটি, ট্যালি, এক্সেল, ডিজাইন, ভিডিও এডিটিং ও এআই-সহ নয়টি কোর্স রয়েছে।",
    ),
  ],
  [
    text("How can I take admission?", "কীভাবে ভর্তি হতে পারি?"),
    text(
      "Complete the admission enquiry form and send the prepared message on WhatsApp. Our team will confirm the next steps.",
      "ভর্তির অনুসন্ধান ফর্ম পূরণ করে তৈরি বার্তাটি হোয়াটসঅ্যাপে পাঠান। আমাদের সঙ্গে পরবর্তী পদক্ষেপ নিশ্চিত করুন।",
    ),
  ],
  [
    text("Are practical classes available?", "হাতে-কলমে ক্লাস হয় কি?"),
    text(
      "Yes. Practical, hands-on computer learning is central to our teaching approach.",
      "হ্যাঁ। হাতে-কলমে কম্পিউটার অনুশীলন আমাদের শিক্ষাপদ্ধতির মূল অংশ।",
    ),
  ],
  [
    text("Do you provide certificates?", "শংসাপত্র দেওয়া হয় কি?"),
    text(
      "Certificates are provided. Please contact us for the specific course completion requirements.",
      "শংসাপত্র দেওয়া হয়। নির্দিষ্ট কোর্স সম্পূর্ণ করার শর্ত জানতে যোগাযোগ করুন।",
    ),
  ],
  [
    text("Is AI training available?", "এআই প্রশিক্ষণ রয়েছে কি?"),
    text(
      "Yes. Explore AI Tools & Digital Skills, Graphic Design with Canva Pro & AI, and YouTube Automation.",
      "হ্যাঁ। এআই টুলস ও ডিজিটাল স্কিলস, ক্যানভা প্রো ও এআই গ্রাফিক ডিজাইন এবং ইউটিউব অটোমেশন কোর্স দেখুন।",
    ),
  ],
  [
    text("How can I contact the institute?", "প্রতিষ্ঠানে কীভাবে যোগাযোগ করব?"),
    text(
      "Call 9231557711 or send a WhatsApp message to 8777624467. We are in Uluberia, Howrah.",
      "9231557711 নম্বরে ফোন করুন অথবা 8777624467 নম্বরে হোয়াটসঅ্যাপ করুন। আমরা উলুবেড়িয়া, হাওড়ায় অবস্থিত।",
    ),
  ],
];
export function whatsappUrl(message: string) {
  return `https://wa.me/91${institute.whatsapp}?text=${encodeURIComponent(message)}`;
}
export function enquiryMessage(course?: string) {
  return `নমস্কার / Hello, I would like to enquire about ${course || "computer courses and admission"} at BHARATIYA YOUTH COMPUTER CENTER.`;
}
export function formMessage(type: string, values: Record<string, string>) {
  return `${institute.name}\n${type}\n\n${Object.entries(values)
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n\nPlease confirm the next steps. / পরবর্তী পদক্ষেপ জানাবেন।`;
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | BHARATIYA YOUTH COMPUTER CENTER` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | BHARATIYA YOUTH COMPUTER CENTER` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
