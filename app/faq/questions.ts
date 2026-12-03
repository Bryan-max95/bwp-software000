import { INITIAL_FAQS, type BWPFAQ } from "@/lib/data";

const english: Record<string, [string, string]> = {
  "faq-1": ["Do you build custom systems?", "Yes. We study how your team works, identify the steps that slow people down, and design software around your processes."],
  "faq-2": ["What size of business do you work with?", "We work with small businesses, midsize companies and larger organizations. A project can range from a single module for a growing team to an integrated platform serving multiple branches."],
  "faq-3": ["Can you modernize an existing system?", "Yes. We review your current software and historical data, then plan the migration to a web, desktop or mobile platform with your team's ongoing operations in mind."],
  "faq-4": ["Do you develop web, mobile and desktop applications?", "Yes. We build browser-based platforms, Windows applications for workflows such as checkout, and native or hybrid mobile apps for sales, stock counts and deliveries."],
  "faq-5": ["Can you integrate with SAP Business One?", "Yes. We connect web applications, supplier portals and point-of-sale systems to SAP Business One using supported integration methods."],
  "faq-6": ["Do you work with Microsoft SQL Server?", "Yes. We design databases, configure on-premises or cloud servers, optimize queries and set up automated backups."],
  "faq-7": ["Can we run the software on our own servers?", "Yes. We can deploy the system on your servers, use AWS, Google Cloud or Azure, or design a hybrid deployment."],
  "faq-8": ["Do you offer cloud hosting?", "Yes. We design cloud-hosted web platforms and databases with HTTPS, data encryption and secure remote access. We discuss availability requirements when planning the deployment."],
  "faq-9": ["Can you migrate data from Excel or legacy software?", "Yes. We extract, clean, consolidate and import your historical records so your team can start working with its existing data on the new platform."],
  "faq-10": ["Is training included?", "Yes. We train administrators and end users and provide user manuals and video guides."],
  "faq-11": ["Do you provide support and maintenance?", "Yes. We offer ongoing plans covering preventive maintenance, issue resolution and updates after the system goes live."],
  "faq-12": ["Can the software connect to our point-of-sale equipment?", "Our desktop and web applications can integrate with thermal receipt printers, handheld or fixed barcode scanners, scales, cash drawers and payment terminals."],
  "faq-13": ["How do you price a project?", "The quote takes into account the modules, target platforms, integrations and data migration you need. We provide a fixed-price proposal with defined project stages."],
  "faq-14": ["How long does development take?", "A single module can take four to six weeks. A complete custom platform typically takes three to six months. We agree on a delivery schedule with weekly milestones."],
  "faq-15": ["How do you protect company data?", "We implement role-based access, password protection, audit logs, SSL/TLS for data in transit and automated daily backups."],
};

export function getQuestion(faq: BWPFAQ, language: "es" | "en") {
  const initial = INITIAL_FAQS.find((item) => item.id === faq.id);
  const translated = english[faq.id];
  const questionEn = faq.questionEn?.trim() || (initial?.question === faq.question && translated?.[0]);
  const answerEn = faq.answerEn?.trim() || (initial?.answer === faq.answer && translated?.[1]);
  return {
    ...faq,
    question: language === "en" && questionEn ? questionEn : faq.question,
    answer: language === "en" && answerEn ? answerEn : faq.answer,
    questionLang: language === "en" && questionEn ? "en" : "es",
    answerLang: language === "en" && answerEn ? "en" : "es",
  };
}
