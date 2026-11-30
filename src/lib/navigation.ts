export type NavItem = {
  label: string;
  href: string;
};

export type NavGroup = {
  label: string;
  href: string;
  items: NavItem[];
};

export const navigation: NavGroup[] = [
  {
    label: "About",
    href: "/about",
    items: [
      { label: "The Centre", href: "/about" },
      { label: "Sayagyi U Ba Khin", href: "/about/sayagyi-u-ba-khin" },
      { label: "Mother Sayamagyi", href: "/about/mother-sayamagyi" },
    ],
  },
  {
    label: "Practice",
    href: "/practice",
    items: [
      { label: "Introduction", href: "/practice" },
      { label: "Theravāda", href: "/practice/theravada" },
      { label: "FAQs", href: "/practice/faq" },
    ],
  },
  {
    label: "Programme",
    href: "/retreat",
    items: [
      { label: "Guidelines", href: "/retreat" },
      { label: "Timetable", href: "/retreat/timetable" },
      { label: "Noble Silence", href: "/retreat/noble-silence" },
      { label: "Lodging & Food", href: "/retreat/lodging" },
    ],
  },
  {
    label: "Join",
    href: "/join",
    items: [
      { label: "Dates", href: "/join" },
      { label: "Venue", href: "/join/venue" },
      { label: "Contribution", href: "/join/contribution" },
      { label: "Register", href: "/join/register" },
    ],
  },
  {
    label: "Prepare",
    href: "/preparations",
    items: [
      { label: "Directions", href: "/preparations" },
      { label: "Before you arrive", href: "/preparations/before-you-arrive" },
      { label: "Arrival", href: "/preparations/arrival" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    items: [
      { label: "Weekly sittings", href: "/resources" },
      { label: "Publications", href: "/resources/publications" },
      { label: "Articles", href: "/resources/articles" },
      { label: "Special days", href: "/resources/special-days" },
    ],
  },
];

export const extraLinks: NavItem[] = [{ label: "Sitemap", href: "/sitemap" }];

export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href;
}

export function isGroupActive(pathname: string, group: NavGroup) {
  if (pathname === group.href || pathname.startsWith(`${group.href}/`)) {
    return true;
  }
  return group.items.some((item) => pathname === item.href);
}
