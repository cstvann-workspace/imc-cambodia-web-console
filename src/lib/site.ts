export const site = {
  name: "IMC Cambodia",
  fullName: "International Meditation Centre Cambodia",
  tagline: "Vipassanā in the tradition of Sayagyi U Ba Khin and Mother Sayamagyi",
  description:
    "A calm place in Phnom Penh to learn Theravāda Buddhist Vipassanā meditation. Ten-day residential courses, weekly sittings, and a simple path back to daily life.",
  city: "Phnom Penh, Cambodia",
  venue: {
    name: "IMC Cambodia Retreat House",
    area: "Quiet edge of Phnom Penh",
    note: "The exact gate, map pin, and arrival notes are sent once your place is confirmed.",
  },
  contact: {
    email: "hello@imccambodia.org",
    phone: "+855 12 000 000",
    phoneHref: "tel:+85512000000",
    whatsapp: "+855 12 000 000",
    whatsappHref: "https://wa.me/85512000000",
  },
  sisterCentres: [
    { name: "IMC Global", href: "https://www.internationalmeditationcentre.org/" },
    { name: "Singapore / Malaysia", href: "https://imcmeditation.org/" },
    { name: "United Kingdom", href: "https://www.internationalmeditationcentre.org/" },
  ],
};

export const courses = [
  {
    id: "dec-2026",
    title: "Ten-day residential course",
    start: "12 Dec 2026",
    end: "22 Dec 2026",
    status: "Open",
    note: "English instruction, with Khmer support when available.",
  },
  {
    id: "mar-2027",
    title: "Ten-day residential course",
    start: "20 Mar 2027",
    end: "30 Mar 2027",
    status: "Open",
    note: "Suitable for new and returning students.",
  },
  {
    id: "jul-2027",
    title: "Ten-day residential course",
    start: "10 Jul 2027",
    end: "20 Jul 2027",
    status: "Open",
    note: "Hot-season course. Extra rest is built into the afternoon.",
  },
  {
    id: "nov-2027",
    title: "Ten-day residential course",
    start: "1 Nov 2027",
    end: "11 Nov 2027",
    status: "Waitlist",
    note: "A few standby places may open closer to the date.",
  },
] as const;
