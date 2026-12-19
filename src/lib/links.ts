// External links sourced from the original rabbitonlinemarriage.com site.
// Keep these in one place so every CTA on the page stays in sync.

export const EXTERNAL_LINKS = {
  line: "https://lin.ee/iEGXG1Y",
  contactForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSfQTTO4CxEZHEovLkRj1snWCR6pDr9Q60tj2jqLtURZp3jqaA/viewform",
  instagram: "https://www.instagram.com/rabbit.kekkon",
  youtube:
    "https://www.youtube.com/@%E3%83%A9%E3%83%93%E5%A9%9A%E7%B5%90%E5%A9%9A%E7%9B%B8%E8%AB%87%E6%89%80RABBIT",
  tiktokShin: "https://www.tiktok.com/@shin_tarot",
  tiktokYuka: "https://www.tiktok.com/@nizinoma_ma",
} as const;

export const TIKTOK_BY_MEMBER: Record<string, string> = {
  SHIN: EXTERNAL_LINKS.tiktokShin,
  YUKA: EXTERNAL_LINKS.tiktokYuka,
};
