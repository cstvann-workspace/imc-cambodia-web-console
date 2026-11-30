import { courses, site } from "@/lib/site";
import { extraLinks, navigation } from "@/lib/navigation";

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "schedule"; rows: { time: string; label: string }[] }
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "cards"; items: { title: string; text: string; href: string }[] }
  | { type: "courses" }
  | { type: "register" }
  | { type: "sitemap" };

export type PageContent = {
  title: string;
  kicker: string;
  description: string;
  lead: string;
  blocks: ContentBlock[];
};

export const pages: Record<string, PageContent> = {
  about: {
    title: "International Meditation Centre",
    kicker: "About",
    description:
      "IMC Cambodia offers Theravāda Vipassanā courses in the tradition of Sayagyi U Ba Khin and Mother Sayamagyi.",
    lead: "We are a small Cambodian home for a very old way of seeing clearly. The work is quiet. The welcome is simple. Anyone with an open mind can begin.",
    blocks: [
      {
        type: "p",
        text: "The International Meditation Centre was founded to share **Theravāda Buddhist Vipassanā** as taught by Sayagyi U Ba Khin and later carried by Mother Sayamagyi. IMC Cambodia continues that lineage in Phnom Penh: ten-day residential courses, a weekly sitting for those who have already sat a course, and a room that stays uncluttered on purpose.",
      },
      {
        type: "p",
        text: "This is not a holiday, a spa, or a philosophy club. It is a practical training of attention. Students come from many jobs, faiths, and languages. Some have never sat still for twenty minutes. Others have practised for years and want a clean, supported space to start again.",
      },
      {
        type: "h2",
        text: "What we hold to",
      },
      {
        type: "ul",
        items: [
          "Teaching is given freely. Food and lodging are supported by voluntary contribution.",
          "The course is residential. You stay on the grounds so the mind can settle.",
          "The method is taught step by step. You do not need prior experience.",
          "Respect for the timetable, the silence, and one another is the only dress code that matters.",
        ],
      },
      {
        type: "cards",
        items: [
          {
            title: "Sayagyi U Ba Khin",
            text: "The Burmese teacher who opened this path to lay people with unusual clarity.",
            href: "/about/sayagyi-u-ba-khin",
          },
          {
            title: "Mother Sayamagyi",
            text: "His foremost disciple, who carried the centres across the world with warmth and discipline.",
            href: "/about/mother-sayamagyi",
          },
          {
            title: "The practice",
            text: "A plain introduction to Ānāpāna and Vipassanā, without extra theory.",
            href: "/practice",
          },
        ],
      },
      {
        type: "callout",
        title: "A Cambodian home for the same tradition",
        text: "Sister centres already teach this method in Myanmar, the UK, Australia, Austria, the US, Singapore, and Malaysia. IMC Cambodia keeps the same spirit: small groups, careful instruction, and a timetable that protects the work.",
      },
    ],
  },
  "about/sayagyi-u-ba-khin": {
    title: "Sayagyi U Ba Khin",
    kicker: "About",
    description:
      "Sayagyi U Ba Khin was a Burmese lay teacher who made Vipassanā practical for people with ordinary lives.",
    lead: "He was an accountant by profession and a meditation teacher by vocation. That mix still shapes how we teach: precise, grounded, and meant for people who go back to work on Monday.",
    blocks: [
      {
        type: "p",
        text: "Sayagyi U Ba Khin (1899–1971) served as Accountant General of Burma. He learned meditation as a layman under Saya Thetgyi, in a line that traces to the monk Ledi Sayadaw. At a time when deep practice was often kept inside monasteries, he showed that householders could train the mind with the same honesty.",
      },
      {
        type: "p",
        text: "In 1952 he established the International Meditation Centre in Yangon. Foreign diplomats, civil servants, and local students sat together. The teaching stayed close to the body: first the breath, then the changing sensations that reveal impermanence, unsatisfactoriness, and non-self — not as slogans, but as something you can feel.",
      },
      {
        type: "quote",
        text: "A calm mind is not an escape from life. It is how we meet life without adding extra heat.",
        cite: "In the spirit of Sayagyi’s instruction",
      },
      {
        type: "p",
        text: "He taught until his death in January 1971. The method he left is compact: morality as a foundation, concentration as a tool, and insight as the point. IMC Cambodia follows that order. We do not add workshops, branding, or extra techniques. The sitting is the course.",
      },
    ],
  },
  "about/mother-sayamagyi": {
    title: "Mother Sayamagyi",
    kicker: "About",
    description:
      "Mother Sayamagyi carried Sayagyi U Ba Khin’s teaching for more than fifty years and opened centres around the world.",
    lead: "Students remember her as both exact and kind. The centres that grew under her care still try to feel like a home, not an institution.",
    blocks: [
      {
        type: "p",
        text: "Daw Mya Thwin, known as Mother Sayamagyi, was Sayagyi U Ba Khin’s leading disciple. After his passing in 1971 she continued the teaching, sitting with students, watching their effort, and correcting with very few words. She taught for more than five decades.",
      },
      {
        type: "p",
        text: "Under her guidance, International Meditation Centres opened far from Yangon. The buildings differ. The daily shape does not: early rising, noble silence, a teacher who has walked the path, and a kitchen that keeps the body steady so the mind can work.",
      },
      {
        type: "p",
        text: "Mother Sayamagyi died in January 2017. Her senior students now lead courses in the same tradition. At IMC Cambodia we keep her tone: warm at the gate, firm on the cushion, and never theatrical.",
      },
      {
        type: "callout",
        title: "Why “Mother”",
        text: "The name is not a title of office. It is how students spoke of someone who looked after the whole of a course — the timetable, the food, and the person who was struggling at 4:30 in the morning.",
      },
    ],
  },
  practice: {
    title: "Introduction to Vipassana Meditation",
    kicker: "Practice",
    description:
      "Vipassanā is a direct way of seeing how body and mind change. IMC Cambodia teaches it in a ten-day residential format.",
    lead: "You will not be asked to believe anything. You will be asked to look carefully, for ten days, with support around you.",
    blocks: [
      {
        type: "p",
        text: "**Vipassanā** means seeing clearly. In this tradition the training starts with **Ānāpāna** — a gentle, continuous awareness of the breath — until the mind is steady enough to feel the body from head to feet. Then the attention is turned to sensation itself: heat, pulse, tightness, ease, the way everything moves.",
      },
      {
        type: "p",
        text: "The point is not to chase a special experience. Pleasant states come and go. Unpleasant states come and go. What grows is a balanced mind that can stay with what is actually here, without running after it or pushing it away.",
      },
      {
        type: "h2",
        text: "How a first course unfolds",
      },
      {
        type: "ol",
        items: [
          "You arrive, set down your phone, and receive simple orientation.",
          "The first days are spent with the breath. This is not a trick. It is how the mind learns to sit.",
          "Vipassanā is then introduced in a clear, practical way.",
          "The last days include mettā — a sitting of goodwill — so you leave the course soft, not raw.",
        ],
      },
      {
        type: "callout",
        title: "You can begin from zero",
        text: "No Sanskrit, no prior retreat, no special fitness. If you can follow spoken English (or sit with a Khmer helper when we have one), and you are willing to stay for the full ten days, you can start.",
      },
      {
        type: "cards",
        items: [
          {
            title: "Theravāda context",
            text: "Where this method sits in Buddhist practice, in plain language.",
            href: "/practice/theravada",
          },
          {
            title: "Common questions",
            text: "Food, sleep, religion, phones, and what if you feel restless.",
            href: "/practice/faq",
          },
        ],
      },
    ],
  },
  "practice/theravada": {
    title: "Theravada Buddhist Meditation",
    kicker: "Practice",
    description:
      "IMC Cambodia teaches Theravāda Buddhist meditation as a lived training, not as a lecture series.",
    lead: "Theravāda means the way of the elders. Here it is less a school of thought and more a daily shape: ethics, stillness, and insight.",
    blocks: [
      {
        type: "p",
        text: "The Buddha’s teaching is often summarised as **sīla, samādhi, paññā** — living cleanly, gathering the mind, and understanding. A ten-day course is a short, intensive way to taste all three. We keep the five precepts, we train attention, and we look at the changing nature of what we call “I”.",
      },
      {
        type: "p",
        text: "You do not need to become Buddhist to sit. You do need to accept the container: no killing, stealing, sexual activity, lying, or intoxicants for the length of the course. That container is what makes the rest possible.",
      },
      {
        type: "h2",
        text: "What we do not add",
      },
      {
        type: "ul",
        items: [
          "No mixing of other meditation systems during the course.",
          "No chanting as performance, no compulsory ritual.",
          "No therapy groups, journaling circles, or digital tracking.",
          "No promise of instant peace. Effort is balanced, not forced.",
        ],
      },
      {
        type: "quote",
        text: "The path is walked with the body. Ideas can wait outside the hall.",
      },
    ],
  },
  "practice/faq": {
    title: "FAQs, Questions & Answers",
    kicker: "Practice",
    description:
      "Straightforward answers for first-time meditators considering a ten-day course in Cambodia.",
    lead: "Most people arrive with the same handful of worries. Here they are, answered without extra fog.",
    blocks: [
      {
        type: "faq",
        items: [
          {
            q: "Do I need meditation experience?",
            a: "No. The course is designed for beginners. Returning students sit the same timetable, with a little more independence.",
          },
          {
            q: "Is this a religious conversion?",
            a: "No. We use a Buddhist method and keep Buddhist precepts for the course. You keep your own faith, or none. What we ask is sincerity on the cushion.",
          },
          {
            q: "Can I keep my phone for emergencies?",
            a: "Phones are stored for the ten days. The centre holds an emergency contact number. If your family must reach you, they call us. This is one of the kindest rules on the list.",
          },
          {
            q: "What if I cannot sit cross-legged?",
            a: "Chairs and extra cushions are available. Stillness of mind matters more than a perfect posture. We only ask that you remain in the hall during group sittings if you can.",
          },
          {
            q: "I take medicine. Is that allowed?",
            a: "Yes. Bring what you already take and tell us on the registration form. The course is not a place to stop prescribed treatment.",
          },
          {
            q: "Can I leave if it feels too hard?",
            a: "Speak to the teacher first. Restlessness is normal around day two and three. If there is a genuine need to leave, we will help you do it quietly and kindly. The request is: please try to stay.",
          },
          {
            q: "Is there a course in Khmer?",
            a: "Instruction is in English. When a Khmer-speaking helper is available, we pair you with them. Write this on your registration if it would help.",
          },
          {
            q: "How much does it cost?",
            a: "There is no fee for the teaching. At the end you may offer a contribution toward food and lodging. See Course Contribution for the current suggestion.",
          },
        ],
      },
    ],
  },
  retreat: {
    title: "Course Guidelines",
    kicker: "Retreat Programme",
    description:
      "Simple agreements that keep a ten-day course safe, quiet, and fair for everyone in the house.",
    lead: "Think of these as the walls of the room. They are not there to impress anyone. They are there so the mind can rest.",
    blocks: [
      {
        type: "h2",
        text: "For the whole course",
      },
      {
        type: "ul",
        items: [
          "Stay on the grounds until closing. Day trips undo the work.",
          "Keep the five precepts: no killing, stealing, sexual activity, false speech, or intoxicants.",
          "Follow the timetable. Sleep, meals, and sittings are part of one design.",
          "Leave phones, books, journals, music, and other practices in storage.",
          "Dress simply and modestly. Soft colours help the hall stay calm.",
          "Do not take photos, record talks, or post from the course.",
        ],
      },
      {
        type: "h2",
        text: "How we treat one another",
      },
      {
        type: "p",
        text: "Men and women have separate lodging and sitting areas. Teachers and servers are here to support the schedule, not to chat. If something is wrong — food, sleep, health, a noisy fan — write a note or speak to the course manager. Small problems are easier to fix early.",
      },
      {
        type: "callout",
        title: "Please arrive ready to stay",
        text: "A course is a closed container. If you already know you must take calls, leave for a meeting, or keep a device, this is not the right ten days. Wait for a season when you can give yourself fully.",
      },
      {
        type: "cards",
        items: [
          { title: "Timetable", text: "A typical day, from early sitting to lights out.", href: "/retreat/timetable" },
          { title: "Noble silence", text: "Why we stop talking, and how it feels after a day or two.", href: "/retreat/noble-silence" },
          { title: "Lodging & food", text: "Rooms, showers, and the vegetarian kitchen.", href: "/retreat/lodging" },
        ],
      },
    ],
  },
  "retreat/timetable": {
    title: "Course Timetable",
    kicker: "Retreat Programme",
    description:
      "A sample daily timetable for a ten-day Vipassanā course at IMC Cambodia.",
    lead: "The clock is a friend. When you do not have to decide what to do next, a lot of noise falls away.",
    blocks: [
      {
        type: "p",
        text: "Times may shift slightly with sunrise and the season. The shape stays the same: rest, sit, walk a little, eat simply, sit again. Group sittings are the spine of the day. Between them you may sit in the hall or rest in your room, as instructed.",
      },
      {
        type: "schedule",
        rows: [
          { time: "4:00", label: "Wake up" },
          { time: "4:30", label: "Morning sitting" },
          { time: "6:30", label: "Breakfast" },
          { time: "8:00", label: "Group sitting" },
          { time: "9:30", label: "Individual practice" },
          { time: "11:00", label: "Lunch, then rest" },
          { time: "13:00", label: "Group sitting" },
          { time: "14:30", label: "Individual practice" },
          { time: "17:00", label: "Tea and fruit" },
          { time: "18:00", label: "Evening sitting" },
          { time: "19:15", label: "Short evening talk" },
          { time: "20:15", label: "Final sitting" },
          { time: "21:00", label: "Lights out" },
        ],
      },
      {
        type: "p",
        text: "New students receive extra instruction in the first days. Old students follow the same hours with fewer words. The last morning includes a closing sitting of mettā and a slow return to speech.",
      },
      {
        type: "callout",
        title: "Sleep is part of the practice",
        text: "Go to bed when the bell says so. Tired heroics do not help. If you are unwell, tell us. Rest is allowed. Disappearing from the hall without a word is not.",
      },
    ],
  },
  "retreat/noble-silence": {
    title: "Noble Silence",
    kicker: "Retreat Programme",
    description:
      "Noble silence is a rest from talking, phones, and small social effort so meditation can deepen.",
    lead: "Silence here is not a punishment. It is a gift you give yourself and everyone else in the house.",
    blocks: [
      {
        type: "p",
        text: "From the first evening until the last morning we keep **noble silence**: no talking, no notes to other students, no eye contact that turns into conversation, no gestures that become a private language. You may speak with the teacher or the course manager when needed.",
      },
      {
        type: "p",
        text: "Most people find the first day odd and the third day spacious. Without chat, the mind shows its usual weather more clearly. That is useful. It is also why we ask you not to “help” another student with a smile-conversation in the dining room. Kindness, during these days, looks like leaving them in peace.",
      },
      {
        type: "h2",
        text: "What silence is not",
      },
      {
        type: "ul",
        items: [
          "It is not coldness. Staff will still meet your practical needs.",
          "It is not a vow for life. Speech returns, hopefully a little cleaner.",
          "It is not a contest. If you must ask for a blanket, ask.",
        ],
      },
      {
        type: "quote",
        text: "When we stop performing for one another, there is more room to see.",
      },
    ],
  },
  "retreat/lodging": {
    title: "Lodging & Food",
    kicker: "Retreat Programme",
    description:
      "Simple rooms, shared bathrooms, and a vegetarian kitchen designed to keep the body steady.",
    lead: "Comfortable enough to rest. Plain enough that the room does not become a project.",
    blocks: [
      {
        type: "h2",
        text: "Sleeping",
      },
      {
        type: "p",
        text: "Lodging is single or twin, separated by gender. Beds have a mattress, mosquito net, and a small place for a bag. Bring your own toiletries, a modest set of clothes, a light shawl for the hall, and any medicine you need. Towels and drinking water are provided.",
      },
      {
        type: "h2",
        text: "Eating",
      },
      {
        type: "p",
        text: "Meals are vegetarian, cooked in a Khmer-home style: rice, soup, stir-fried vegetables, fruit, tea. Breakfast and lunch are the main meals. The evening is light, so sleep stays easier. Please tell us about allergies on the form. We cannot run a full vegan or gluten-free kitchen every course, but we try to keep a safe option on the table.",
      },
      {
        type: "ul",
        items: [
          "No outside food in the rooms (ants and monkeys are wiser than we are).",
          "Coffee is limited. If you usually drink a lot, taper a little before you arrive.",
          "Drinking water is always available.",
        ],
      },
      {
        type: "callout",
        title: "Accessibility",
        text: "The house has a few ground-floor rooms. If stairs, heat, or sitting on the floor would be hard, write to us before you register. We will say honestly whether this venue can support you.",
      },
    ],
  },
  join: {
    title: "Course Dates",
    kicker: "Join a Course",
    description: `Upcoming ten-day Vipassanā courses at IMC Cambodia in ${site.city}.`,
    lead: "We keep the calendar small on purpose. A course with too many people stops feeling like a household.",
    blocks: [
      { type: "courses" },
      {
        type: "p",
        text: "Courses begin on the evening of the start date and close after breakfast on the final morning. Please do not book a same-day outbound flight. Give yourself a quiet night in Phnom Penh afterwards if you can.",
      },
      {
        type: "cards",
        items: [
          { title: "The venue", text: "Where we sit, and what the grounds feel like.", href: "/join/venue" },
          { title: "Contribution", text: "Teaching is free. Here is how food and lodging are kept going.", href: "/join/contribution" },
          { title: "Register", text: "A short form. We reply within a few days.", href: "/join/register" },
        ],
      },
    ],
  },
  "join/venue": {
    title: "Retreat Venue",
    kicker: "Join a Course",
    description: `${site.venue.name} is a quiet residential house on the edge of Phnom Penh.`,
    lead: `${site.venue.area}. ${site.venue.note}`,
    blocks: [
      {
        type: "p",
        text: "The house is a former family compound turned into a small centre: a meditation hall, a dining room, separate wings for men and women, a garden for walking, and a kitchen that starts work before dawn. You will hear birds, the occasional rooster, and rain on the roof in season. You will not hear nightlife.",
      },
      {
        type: "h2",
        text: "What to expect on the grounds",
      },
      {
        type: "ul",
        items: [
          "Shoes off at the hall. A rack is by the door.",
          "Walking paths are short. This is not a forest monastery.",
          "Heat is real. We use fans, early hours, and shade. Dress in breathable fabric.",
          "The neighbourhood is residential. Please keep voices low even after the course ends.",
        ],
      },
      {
        type: "callout",
        title: "Why we share the pin later",
        text: "A closed course needs a quiet gate. Publishing a public map tends to bring visitors, deliveries, and curiosity in the middle of silence. Once you are accepted, you receive a map, a landmark, and a phone number for the tuk-tuk driver.",
      },
    ],
  },
  "join/contribution": {
    title: "Course Contribution",
    kicker: "Join a Course",
    description:
      "Teaching at IMC Cambodia is freely given. A voluntary contribution keeps food, rent, and electricity going.",
    lead: "No one is turned away for lack of money. No one is charged a tuition fee. The kitchen, however, still needs rice.",
    blocks: [
      {
        type: "p",
        text: "In this tradition the **Dhamma is not sold**. Teachers and many servers offer their time. At the end of the course you may give what feels right toward lodging and meals. The suggestion below is a guide for those who can afford a fair share, not a bill.",
      },
      {
        type: "h2",
        text: "Current suggestion",
      },
      {
        type: "ul",
        items: [
          "Ten-day course, food and lodging: **USD 150** if you can.",
          "Give more if the course left you able to. Give less if you need to.",
          "Weekly sittings for old students: a small bowl by the door, no amount named.",
        ],
      },
      {
        type: "p",
        text: "Contributions can be made in cash (USD or KHR) or by local bank transfer. Details are on the closing morning. Please do not send money with your registration. First we see if there is a place; then we sit; then, if you wish, you give.",
      },
      {
        type: "quote",
        text: "Dana is not a price. It is how the next student finds a cooked meal and a clean mat.",
      },
    ],
  },
  "join/register": {
    title: "Course Registration",
    kicker: "Join a Course",
    description:
      "Register for a ten-day residential Vipassanā course at IMC Cambodia.",
    lead: "Tell us a little about yourself. We read every form. If a course is full, we will say so and offer the next date.",
    blocks: [
      {
        type: "callout",
        title: "Before you send",
        text: "Please read the course guidelines and confirm you can stay for the full ten days. If you are in psychiatric care, recently unwell, or unsure whether a silent retreat is right, email us first.",
      },
      { type: "register" },
    ],
  },
  preparations: {
    title: "Directions & Travel Plan",
    kicker: "Retreat Preparations",
    description:
      "How to reach IMC Cambodia from Phnom Penh airport, the city, or the provinces.",
    lead: "Arrive unrushed. The course begins at the gate, not on the cushion.",
    blocks: [
      {
        type: "h2",
        text: "From the airport (PNH)",
      },
      {
        type: "p",
        text: "Plan 45–90 minutes by car, depending on rain and school traffic. A passapp or Grab car is easiest if you are new to the city. Tuk-tuks are fine if you travel light. We will send a pin and a landmark with your confirmation. Please do not come the night before unless we have offered a bed.",
      },
      {
        type: "h2",
        text: "From the city or the provinces",
      },
      {
        type: "ul",
        items: [
          "Aim to arrive between 2:00 and 5:00 pm on the opening day.",
          "If you are coming from Siem Reap, Battambang, or Sihanoukville, travel that morning — not at midnight.",
          "Leave international departures until the day after closing. Immigration lines and the course do not mix well.",
        ],
      },
      {
        type: "callout",
        title: "Visa and health",
        text: "We cannot sponsor visas. If you are flying in only for the course, make sure your entry permission covers the full dates plus a buffer. Bring any regular medication in original packaging.",
      },
    ],
  },
  "preparations/before-you-arrive": {
    title: "Pre-Course Preparations",
    kicker: "Retreat Preparations",
    description:
      "A short, practical list so you arrive light, rested, and ready to hand over your phone.",
    lead: "A little homework makes the first evening kinder.",
    blocks: [
      {
        type: "h2",
        text: "What to pack",
      },
      {
        type: "ul",
        items: [
          "Loose, modest clothes for ten days. Shoulders and knees covered.",
          "A light jumper for dawn in the hall, even in hot season.",
          "Toiletries, earplugs if you are a light sleeper, a water bottle.",
          "Any medicine, glasses, and a simple analog watch if you like.",
          "One pair of slip-on shoes. Laundry is limited; pack enough socks.",
        ],
      },
      {
        type: "h2",
        text: "What to leave behind",
      },
      {
        type: "ul",
        items: [
          "Books, journals, laptops, headphones, scented oils, extra snacks.",
          "Work plans. Tell colleagues you are unreachable.",
          "New diets, caffeine crashes, or a plan to “also do yoga”. Let this be one thing.",
        ],
      },
      {
        type: "h2",
        text: "The week before",
      },
      {
        type: "ol",
        items: [
          "Sleep a little earlier if your nights are late.",
          "Ease off alcohol and heavy nightlife. The first 4:00 am is gentler that way.",
          "Write your emergency contact on paper. We will keep it with the office phone.",
          "Finish the conversations that would otherwise follow you into silence.",
        ],
      },
    ],
  },
  "preparations/arrival": {
    title: "Arrival, Check-in/out",
    kicker: "Retreat Preparations",
    description:
      "How opening afternoon and closing morning work at IMC Cambodia.",
    lead: "We keep arrivals unhurried and goodbyes unsticky. Both are part of the course.",
    blocks: [
      {
        type: "h2",
        text: "Check-in",
      },
      {
        type: "p",
        text: "Come between 2:00 and 5:00 pm. A server will take your name, show you a room, and collect phones and valuables for the safe. You will receive a simple orientation: where to sit, where to eat, how to ask for help. Dinner is light. Silence begins after the evening sitting.",
      },
      {
        type: "h2",
        text: "During the course",
      },
      {
        type: "p",
        text: "If a family emergency happens, the office will find you. If you feel ill, tell the manager. Do not leave the grounds, even for a “quick errand”. The container only works if it stays closed.",
      },
      {
        type: "h2",
        text: "Check-out",
      },
      {
        type: "p",
        text: "On the last morning we sit mettā, return devices, share a breakfast with speech, and open a bowl for contributions. Please leave by late morning so the servers can rest. If you need a taxi to the airport, ask the night before — not in the dining-room doorway as you go.",
      },
      {
        type: "callout",
        title: "After you leave",
        text: "The city will feel loud. That is normal. Sit a little the next day if you can. Weekly sittings are there for old students who live in Phnom Penh.",
      },
    ],
  },
  resources: {
    title: "Regular Meditation Programme",
    kicker: "Resources",
    description:
      "Weekly group sittings in Phnom Penh for students who have completed a ten-day course.",
    lead: "A course plants something. A regular sitting keeps it from drying out in traffic and email.",
    blocks: [
      {
        type: "h2",
        text: "Weekly sitting",
      },
      {
        type: "ul",
        items: [
          "Sunday 7:00–8:30 am",
          "Open to old students (anyone who has finished a ten-day course in this tradition)",
          "No booking. Arrive a few minutes early. Shoes at the door.",
        ],
      },
      {
        type: "p",
        text: "Once a month the Sunday sitting is followed by tea and a short Q&A. New students are welcome to email us if they have sat a course elsewhere in the U Ba Khin tradition and wish to join.",
      },
      {
        type: "cards",
        items: [
          { title: "Publications", text: "A small shelf of trusted reading — optional, never required.", href: "/resources/publications" },
          { title: "Articles", text: "Short notes from Cambodia on returning to ordinary life.", href: "/resources/articles" },
          { title: "Special days", text: "Observances we mark quietly through the year.", href: "/resources/special-days" },
        ],
      },
    ],
  },
  "resources/publications": {
    title: "Newsletter & Publications",
    kicker: "Resources",
    description:
      "A quiet newsletter and a short reading list for students of the U Ba Khin tradition.",
    lead: "We write rarely. When we do, it is about dates, practical notes, and the occasional reminder to sit.",
    blocks: [
      {
        type: "h2",
        text: "Newsletter",
      },
      {
        type: "p",
        text: `A few times a year we send course dates and a paragraph from the house. Subscribe by emailing ${site.contact.email} with the subject “newsletter”. We will not add you to anything else.`,
      },
      {
        type: "h2",
        text: "On the shelf",
      },
      {
        type: "ul",
        items: [
          "Talks and letters from Sayagyi U Ba Khin, for historical context.",
          "Simple manuals on Ānāpāna and Vipassanā used at sister centres.",
          "A one-page Khmer/English glossary for local students.",
        ],
      },
      {
        type: "callout",
        title: "Reading is optional",
        text: "If a book pulls you out of the body and into ideas, put it down. The course is the teacher. Print is a companion for later, not a substitute for sitting.",
      },
    ],
  },
  "resources/articles": {
    title: "Articles",
    kicker: "Resources",
    description:
      "Short original notes from IMC Cambodia on beginning, sitting, and coming home.",
    lead: "Three small pieces. None of them replace a course. They are here if a friend asks “what is it actually like?”",
    blocks: [
      {
        type: "h2",
        text: "Why ten days, not a weekend",
      },
      {
        type: "p",
        text: "A weekend can introduce the idea of sitting. Ten days give the nervous system time to believe you. The first two days are often a negotiation with restlessness. Around the middle, the argument gets quieter. The last days are for learning how to leave without throwing the work away. That arc does not fit into Saturday afternoon.",
      },
      {
        type: "h2",
        text: "The first sitting is allowed to be ordinary",
      },
      {
        type: "p",
        text: "People imagine lightning. What they usually meet is a stiff knee, a loud fan, and a mind that wants to plan lunch. That is not failure. It is the material. We train with what is already here. If something vast appears, fine. If not, you still practised honesty, which is rarer.",
      },
      {
        type: "h2",
        text: "Coming back to Phnom Penh traffic",
      },
      {
        type: "p",
        text: "The motos will still cut in. Email will still pile up. The difference, if the course took, is a half-second before you answer. That half-second is the whole path in miniature. Old students are invited to the Sunday sitting so the half-second has somewhere to be remembered.",
      },
    ],
  },
  "resources/special-days": {
    title: "IMC Special Days",
    kicker: "Resources",
    description:
      "Days IMC Cambodia marks with extra sitting, not with spectacle.",
    lead: "We observe a few dates each year. The hall stays simple. The kettle goes on afterwards.",
    blocks: [
      {
        type: "ul",
        items: [
          "**Sayagyi U Ba Khin’s memorial** — 19 January. An early sitting and a short remembrance.",
          "**Mother Sayamagyi’s memorial** — January. Quiet flowers, no speeches.",
          "**Māgha Pūjā, Vesak, and Āsāḷha Pūjā** — the classical observances, timed to the moon.",
          "**Khmer New Year** — the centre rests. No residential course is scheduled across the holiday week.",
          "**Kathina season** — old students may offer cloth or kitchen goods if they wish. Never required.",
        ],
      },
      {
        type: "p",
        text: "Exact times go out on the newsletter a week ahead. If you are travelling and want to sit on one of these mornings, write to us. There is usually a mat.",
      },
    ],
  },
  sitemap: {
    title: "Sitemap",
    kicker: "Index",
    description: "Every page on the IMC Cambodia site, in the same order as the sidebar.",
    lead: "A single list, for people who like to see the whole house at once.",
    blocks: [{ type: "sitemap" }],
  },
};

export function getPage(slug: string) {
  return pages[slug];
}

export function getAllSlugs() {
  return Object.keys(pages);
}

export function getSitemapEntries() {
  return [
    { label: "Home", href: "/" },
    ...navigation.flatMap((group) => [
      { label: group.label, href: group.href },
      ...group.items,
    ]),
    ...extraLinks,
  ];
}

export const upcomingCourse = courses[0];
