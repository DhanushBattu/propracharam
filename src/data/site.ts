export const SITE = {
  name: "Pro Pracharam",
  tagline: "A Pro for Your Pracharam.",
  teluguTagline: "మీ ప్రచారానికి ప్రో.",
  description:
    "Ad commercials, reels, posters, photography, websites and social media for businesses, in Telugu and English.",
  email: "propracharam@gmail.com",
  instagramUrl: "https://www.instagram.com/pro_pracharam",
  instagramHandle: "@pro_pracharam",
} as const;

/** Both numbers take calls and WhatsApp. Quote links go to the first one. */
export const PHONES = [
  { show: "98857 48474", full: "919885748474" },
  { show: "76748 21354", full: "917674821354" },
] as const;

/** A WhatsApp chat with the message already typed. */
export const whatsapp = (text: string, number: string = PHONES[0].full) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export const askFor = (thing: string) =>
  whatsapp(`Hi Pro Pracharam, I'd like a quote for ${thing}. My business is `);

export const HELLO = "Hi Pro Pracharam, I saw your website and I'd like to promote my business.";

export const PACKAGE_CHOICES = ["Not sure yet", "Basic", "Growth", "Premium", "Something custom", "No package, just this service"] as const;
