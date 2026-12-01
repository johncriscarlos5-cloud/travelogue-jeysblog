export interface BlogFigure {
  id: string;
  figNumber: string;
  src: string;
  alt: string;
  caption: string;
  locationNote: string;
  aspectRatio: '16:9' | '4:3' | '3:4';
}

export const BLOG_METADATA = {
  publicationName: 'Travelogue',
  location: 'San Marcelino, Zambales',
  category: 'Travel Essay',
  readTime: '3 min read',
  title: 'Mapanuepe Lake: The “New Zealand of Zambales”',
  subtitle:
    'A personal journey through rough mountain trails, calm lake waters, and warm local hospitality in San Marcelino, Zambales.',
};

export const AUTHOR_PROFILE = {
  name: 'John Cris Carlos',
  role: 'Author & Traveler',
  location: 'Zambales, Philippines',
  bio: 'Sharing stories, photographs, and field notes from travels across Zambales and beyond.',
  phone: '09617304383',
  email: 'johncriscarlos5@gmail.com',
  facebookUrl: 'https://www.facebook.com/share/1Hmqdcrx58/?mibextid=wwXIfr',
};

export const TRAVELOGUE_PARAGRAPHS = [
  {
    id: 'origin',
    heading: 'Origin & Scenery',
    text: 'Located in San Marcelino, Zambales, Mapanuepe Lake is a beautiful destination surrounded by mountains and calm waters. However, behind its peaceful scenery is a history shaped by a natural disaster. The lake was formed following the cataclysmic eruption of Mount Pinatubo in 1991. The lahars that flowed after the eruption blocked the drainage of the Mapanuepe River, causing the Mapanuepe Valley and its settlements to become flooded. Today, what was once an inhabited valley has become one of Zambales’ remarkable natural attractions.',
  },
  {
    id: 'journey',
    heading: 'The Journey & Hospitality',
    text: 'Getting to Mapanuepe Lake was an adventure in itself. The road was rough and uneven, with rocky paths and flowing streams that we had to cross along the way. The route was also confusing, so having a local tour guide was necessary to avoid getting lost. The journey was tiring, and there were moments when the difficult road made the destination seem farther away. However, everything changed when we finally arrived. I was immediately amazed by the wide stretch of water surrounded by mountains. The lake was calm, the air was fresh, and the entire place had a peaceful atmosphere. As I looked around, I found myself appreciating the scenery and the quietness that came with it. Another thing that made the experience more memorable was the locals. They were accommodating, hospitable, and friendly, making us feel welcome throughout our visit. After everything we went through to get there, the view and the warm hospitality made the journey worthwhile.',
  },
  {
    id: 'reflection',
    heading: 'Lasting Reflections',
    text: 'Visiting Mapanuepe Lake made me realize that some experiences become more meaningful because of the challenges along the way. Despite the exhausting road, the beauty and peaceful atmosphere of the lake made the trip memorable. It also reminded me that nature can transform even the most difficult circumstances into something extraordinary. I left the place with a greater appreciation for nature and memories worth keeping. After witnessing its breathtaking scenery for myself, I would not be surprised why Mapanuepe Lake is called the “New Zealand of Zambales.”',
  },
];

export const HERO_FIGURE: BlogFigure = {
  id: 'hero-lake',
  figNumber: 'Fig. 01',
  src: '/assets/aistudio/IMG_9141_6f9e3e7e.jpeg',
  alt: 'View of Mapanuepe Lake framed by tall trees, green shoreline grass, and surrounding Zambales mountains under bright blue skies',
  caption: 'Mapanuepe Lake framed by shoreline trees and the surrounding Zambales mountain range.',
  locationNote: 'San Marcelino, Zambales',
  aspectRatio: '4:3',
};

export const GALLERY_FIGURES: BlogFigure[] = [
  {
    id: 'meadow-view',
    figNumber: 'Fig. 02',
    src: '/assets/aistudio/IMG_9322_08594bcb.jpeg',
    alt: 'Open green grassy plain leading to Mapanuepe Lake with green hills and bright white clouds overhead',
    caption: 'Wide green pasture and calm lake waters beneath the Zambales peaks.',
    locationNote: 'Mapanuepe Valley',
    aspectRatio: '3:4',
  },
  {
    id: 'shoreline-portrait',
    figNumber: 'Fig. 03',
    src: '/assets/aistudio/IMG_9118_5d364119.jpeg',
    alt: 'John Cris Carlos standing on the grassy shore of Mapanuepe Lake with shimmering blue water and mountain ridges behind',
    caption: 'Arriving along the sunlit shore after crossing the rough valley trail.',
    locationNote: 'Mapanuepe Shoreline',
    aspectRatio: '3:4',
  },
  {
    id: 'grass-rest',
    figNumber: 'Fig. 04',
    src: '/assets/aistudio/IMG_9288_5117d7b4.jpeg',
    alt: 'John Cris Carlos seated in the shaded meadow grass with Mapanuepe Lake and green mountains in the distance',
    caption: 'Taking in the quiet atmosphere and fresh air along the lakefront.',
    locationNote: 'Lakeside Meadow',
    aspectRatio: '3:4',
  },
];

export const TRAIL_VIDEO = {
  src: '/assets/aistudio/IMG_8999_74fc7c22.mov',
  poster: '/assets/aistudio/IMG_9141_6f9e3e7e.jpeg',
  caption:
    'Clip 01 — Riding along the open valley trail past grazing cattle with the Zambales mountains rising in the distance.',
  locationNote: 'On the road to Mapanuepe Lake',
};

export const FIELD_NOTES = [
  {
    label: 'Location',
    value: 'San Marcelino, Zambales',
  },
  {
    label: 'Origin',
    value: '1991 Mt. Pinatubo Lahar',
  },
  {
    label: 'Terrain',
    value: 'Rocky Trails & Streams',
  },
  {
    label: 'Known As',
    value: 'New Zealand of Zambales',
  },
];
