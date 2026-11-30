export type PageImage = {
  src: string;
  alt: string;
};

const bySlug: Record<string, PageImage> = {
  about: {
    src: "/images/mountains.jpg",
    alt: "Morning light over distant mountains",
  },
  "about/sayagyi-u-ba-khin": {
    src: "/images/sunrise.jpg",
    alt: "Sunrise across a quiet field",
  },
  "about/mother-sayamagyi": {
    src: "/images/flowers.jpg",
    alt: "Yellow flowers in open air",
  },
  practice: {
    src: "/images/meditation.jpg",
    alt: "A person sitting in meditation at dawn",
  },
  "practice/theravada": {
    src: "/images/plant.jpg",
    alt: "A simple green plant against a pale wall",
  },
  "practice/faq": {
    src: "/images/forest.jpg",
    alt: "A path through a quiet forest",
  },
  retreat: {
    src: "/images/forest.jpg",
    alt: "Sunlight on a walking path between trees",
  },
  "retreat/timetable": {
    src: "/images/sunrise.jpg",
    alt: "Early light over misty ground",
  },
  "retreat/noble-silence": {
    src: "/images/mountains.jpg",
    alt: "Clouds filling a mountain valley",
  },
  "retreat/lodging": {
    src: "/images/food.jpg",
    alt: "A simple vegetarian meal",
  },
  join: {
    src: "/images/mist.jpg",
    alt: "A road through green hills",
  },
  "join/venue": {
    src: "/images/village.jpg",
    alt: "A quiet house in a green valley",
  },
  "join/contribution": {
    src: "/images/plant.jpg",
    alt: "A living plant, simply kept",
  },
  "join/register": {
    src: "/images/meditation.jpg",
    alt: "Sitting in the early morning",
  },
  preparations: {
    src: "/images/mist.jpg",
    alt: "A winding road through the hills",
  },
  "preparations/before-you-arrive": {
    src: "/images/forest.jpg",
    alt: "A forest path ready to walk",
  },
  "preparations/arrival": {
    src: "/images/village.jpg",
    alt: "Houses among trees at the edge of the hills",
  },
  resources: {
    src: "/images/sunrise.jpg",
    alt: "A still morning landscape",
  },
  "resources/publications": {
    src: "/images/plant.jpg",
    alt: "Quiet green leaves",
  },
  "resources/articles": {
    src: "/images/forest.jpg",
    alt: "Trees and a walking path",
  },
  "resources/special-days": {
    src: "/images/flowers.jpg",
    alt: "Flowers in sunlight",
  },
};

export const homeImages = {
  hero: {
    src: "/images/meditation.jpg",
    alt: "A person sitting in meditation at sunrise",
  },
  sit: {
    src: "/images/sunrise.jpg",
    alt: "Dawn over open ground",
  },
  see: {
    src: "/images/forest.jpg",
    alt: "Light falling through trees",
  },
  comingHome: {
    src: "/images/mist.jpg",
    alt: "Hills after rain",
  },
  about: {
    src: "/images/mountains.jpg",
    alt: "Mountains above the clouds",
  },
  practice: {
    src: "/images/meditation.jpg",
    alt: "Morning sitting",
  },
  retreat: {
    src: "/images/village.jpg",
    alt: "A small house in a valley",
  },
  join: {
    src: "/images/flowers.jpg",
    alt: "Open flowers in daylight",
  },
};

export const fallbackImage: PageImage = {
  src: "/images/mist.jpg",
  alt: "Quiet hills under morning light",
};

export function getPageImage(slug: string): PageImage {
  return bySlug[slug] ?? fallbackImage;
}
