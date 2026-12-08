import faqData from "@/data/faq.json";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Nova",
  description:
    "Nova is a fictional technology company focused on curiosity, collaboration and meaningful innovation.",
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};