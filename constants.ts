import type { Theme, Event, TrainingModule, Creator, Sponsor, User, FeaturedItem } from './types';

// Mock user database, simulating Prisma
export const USERS: User[] = [
  {
    id: 'clxrz2p5g000008l3b1a9d7k9',
    name: 'Curiositus',
    email: 'curiositus@kasuku.com',
    image: null,
    role: 'SUPERADMIN',
    // In a real app, this would be a hash. This is for simulation only.
    passwordHash: 'SetAStrongPasswordHere',
  },
  {
    id: 'user_google_mock',
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    image: `https://api.dicebear.com/8.x/initials/svg?seed=Alex Doe`,
    role: 'VIEWER',
  }
];

export let THEMES: Theme[] = [
  { id: '1', name: 'History', slug: 'history' },
  { id: '2', name: 'Music', slug: 'music' },
  { id: '3', name: 'Cinema', slug: 'cinema' },
  { id: '4', name: 'Literature', slug: 'literature' },
  { id: '5', name: 'Politics', slug: 'politics' },
  { id: '6', name: 'Science & Tech', slug: 'science-tech' },
  { id: '7', name: 'Heritage', slug: 'heritage' },
  { id: '8', name: 'Figures', slug: 'figures' },
  { id: '9', name: 'Social Movements', slug: 'social-movements' },
  { id: '10', name: 'Sports', slug: 'sports' },
  { id: '11', name: 'Health', slug: 'health' },
];

export const THEME_COLORS: Record<string, string> = {
  'history': '#9B59B6', // Amethyst
  'music': '#3498DB', // Peter River
  'cinema': '#E74C3C', // Alizarin
  'literature': '#2ECC71', // Emerald
  'politics': '#34495E', // Wet Asphalt
  'science-tech': '#1ABC9C', // Turquoise
  'heritage': '#D35400', // Pumpkin
  'figures': '#F1C40F', // Sun Flower
  'social-movements': '#C0392B', // Pomegranate
  'sports': '#27AE60', // Nephritis
  'health': '#E67E22', // Carrot
};

const CREATORS: Creator[] = [
    {
        id: 'creator1',
        name: 'Kasuku Academy – Équipe éditoriale',
        avatarUrl: 'https://i.postimg.cc/8cYFbspt/Kasuku-logo.png',
        bio: 'Curateurs de contenus culturels panafricains, pédagogie accessible et sourcée.',
        links: ['#']
    },
    {
        id: 'creator2',
        name: 'Kasuku Health – Unité Éducation Santé',
        avatarUrl: 'https://api.dicebear.com/8.x/icons/svg?seed=health',
        bio: 'Contenus sur la santé validés par des experts, pour une information claire et fiable.',
        links: ['#']
    }
];

const SPONSORS: Sponsor[] = []; // No sponsors for now

let ALL_TRAINING_MODULES: TrainingModule[] = [
    { 
      id: 'tm1', 
      title: 'The Origins of Humankind in Africa', 
      slug: 'origins-of-humankind', 
      summary: 'Explore the earliest stages of human evolution.', 
      durationMin: 45, 
      level: 'Beginner',
      updatedAt: '2023-10-26',
      language: 'en',
      objectives: ['Understand key milestones in human evolution.', 'Identify major hominid species.', 'Appreciate the significance of African fossil sites.'],
      creators: [CREATORS[0]],
      sponsors: [],
      eventIds: ['evt9'],
      tags: ['paleoanthropology', 'evolution', 'science'],
      sections: [
        { id: 's1', title: 'Early Hominids', order: 1, lessons: [
            { id: 'l1-1', title: 'Introduction to Paleoanthropology', type: 'video', durationMin: 15, order: 1 },
            { id: 'l1-2', title: 'The Great Rift Valley', type: 'pdf', durationMin: 10, order: 2 },
        ]}
      ]
    },
    { 
      id: 'tm2', 
      title: 'Advanced Paleoanthropology', 
      slug: 'advanced-paleoanthropology', 
      summary: 'A deep dive into fossil analysis and hominid evolution.', 
      durationMin: 90, 
      level: 'Advanced',
      updatedAt: '2023-11-15',
      language: 'en',
      objectives: ['Master fossil dating techniques.', 'Analyze complex phylogenetic trees.', 'Critically evaluate competing evolutionary theories.'],
      creators: [CREATORS[0]],
      sponsors: [],
      eventIds: ['evt9'],
      tags: ['paleoanthropology', 'fossils', 'genetics'],
      sections: [
        { id: 's2', title: 'Advanced Topics', order: 1, lessons: [
            { id: 'l2-1', title: 'Radiometric Dating Methods', type: 'video', durationMin: 30, order: 1 },
            { id: 'l2-2', title: 'Genetic Analysis of Ancient DNA', type: 'pdf', durationMin: 25, order: 2 },
            { id: 'l2-3', title: 'Final Quiz', type: 'quiz', durationMin: 35, order: 3 },
        ]}
      ]
    },
    { 
      id: 'tm3', 
      title: 'Decolonization and the Building of African States', 
      slug: 'decolonization-africa', 
      summary: 'Understand the political and social shifts of post-colonial Africa.', 
      durationMin: 60, 
      level: 'Intermediate',
      updatedAt: '2024-01-20',
      language: 'en',
      objectives: ['Analyze the causes of decolonization.', 'Compare different paths to independence.', 'Understand the challenges of nation-building.'],
      creators: [CREATORS[0]],
      sponsors: [],
      eventIds: ['evt19', 'evt10', 'evt20'],
      tags: ['decolonization', 'politics', 'history'],
      sections: [
        { id: 's3', title: 'The Path to Independence', order: 1, lessons: [
            { id: 'l3-1', title: 'Post-WWII Context', type: 'video', durationMin: 20, order: 1 },
            { id: 'l3-2', title: 'Key Independence Leaders', type: 'pdf', durationMin: 15, order: 2 },
        ]}
      ]
    },
    { 
      id: 'tm4', 
      title: 'African History and Epistemology', 
      slug: 'african-epistemology', 
      summary: 'An introduction to the work of Cheikh Anta Diop and African-centered historiography.', 
      durationMin: 75, 
      level: 'Intermediate',
      updatedAt: '2024-02-10',
      language: 'en',
      objectives: ['Grasp the core tenets of Cheikh Anta Diop\'s theories.', 'Understand the concept of Afrocentricity in history.', 'Critique Eurocentric historical narratives.'],
      creators: [CREATORS[0]],
      sponsors: [],
      eventIds: ['evt38'],
      tags: ['historiography', 'afrocentricity', 'philosophy'],
      sections: [
        { id: 's4', title: 'Cheikh Anta Diop', order: 1, lessons: [
            { id: 'l4-1', title: 'Egypt and Black Africa', type: 'video', durationMin: 30, order: 1 },
            { id: 'l4-2', title: 'Reading "Nations nègres et culture"', type: 'pdf', durationMin: 20, order: 2 },
            { id: 'l4-3', title: 'Quiz on Key Concepts', type: 'quiz', durationMin: 25, order: 3 },
        ]}
      ]
    },
    {
      id: 'tm5',
      title: 'World Afro Day: Cheveux, Dignité & Histoire',
      slug: 'world-afro-day-15-septembre',
      summary: 'Célèbre la beauté et la dignité des cheveux afro et combat les discriminations capillaires.',
      level: 'Débutant',
      durationMin: 75,
      language: 'fr',
      updatedAt: '2024-09-01',
      eventIds: ['evt39'],
      creators: [CREATORS[0]],
      sponsors: [],
      tags: ['identité', 'droits', 'culture'],
      objectives: [
        'Comprendre l’histoire sociale et culturelle des coiffures afro.',
        'Identifier les formes de discrimination capillaire et les cadres juridiques.',
        'Valoriser les pratiques d’entretien saines et l’expression identitaire.',
        'Produire une mini-capsule de sensibilisation (affiche/vidéo courte).'
      ],
      sections: [
        { id: 's5-1', title: 'Contexte & histoire', order: 1, lessons: [
            { id: 'l5-1-1', title: 'Introduction au World Afro Day', type: 'video', durationMin: 7, order: 1 },
            { id: 'l5-1-2', title: 'Chronologie express', type: 'pdf', durationMin: 8, order: 2 },
            { id: 'l5-1-3', title: 'Témoignage audio', type: 'audio', durationMin: 10, order: 3 }
        ]},
        { id: 's5-2', title: 'Dignité, droits & politiques', order: 2, lessons: [
            { id: 'l5-2-1', title: 'Guide juridique pratique', type: 'pdf', durationMin: 10, order: 1 },
            { id: 'l5-2-2', title: 'Étude de cas', type: 'video', durationMin: 9, order: 2 },
            { id: 'l5-2-3', title: 'Quiz: notions clés', type: 'quiz', durationMin: 8, order: 3 }
        ]},
        { id: 's5-3', title: 'Soin & culture vivante', order: 3, lessons: [
            { id: 'l5-3-1', title: 'Routine saine pour cheveux afro', type: 'video', durationMin: 8, order: 1 },
            { id: 'l5-3-2', title: 'Ressources pratico-pratiques', type: 'pdf', durationMin: 5, order: 2 },
            { id: 'l5-3-3', title: 'Défi créatif (optionnel)', type: 'video', durationMin: 10, order: 3 }
        ]}
      ]
    },
    {
      id: 'tm6',
      title: 'VIH — Prévention & protection',
      slug: 'vih-prevention-protection-1er-decembre',
      summary: 'Un module essentiel pour comprendre le VIH, les modes de transmission, les outils de prévention modernes et comment lutter contre la stigmatisation.',
      level: 'Intermédiaire',
      durationMin: 105,
      language: 'fr',
      updatedAt: '2024-11-20',
      eventIds: ['evt40'],
      creators: [CREATORS[1]],
      sponsors: [],
      tags: ['santé', 'prévention', 'vih', 'sensibilisation'],
      objectives: [
        'Connaître les modes de transmission du VIH et ce qui ne transmet pas le VIH.',
        'Maîtriser les outils de prévention : préservatifs, PrEP, PEP, dépistage, U=U.',
        'Savoir où et comment se faire dépister et comprendre l’importance du traitement.',
        'Lutter contre la stigmatisation et les idées reçues.'
      ],
      sections: [
        { id: 's6-1', title: 'Comprendre le VIH', order: 1, lessons: [
            { id: 'l6-1-1', title: 'VIH vs SIDA : Les différences', type: 'video', durationMin: 9, order: 1 },
            { id: 'l6-1-2', title: 'Fiche transmission & mythes', type: 'pdf', durationMin: 10, order: 2 },
            { id: 'l6-1-3', title: 'Témoignage d’un soignant', type: 'audio', durationMin: 10, order: 3 }
        ]},
        { id: 's6-2', title: 'Prévenir efficacement', order: 2, lessons: [
            { id: 'l6-2-1', title: 'Préservatifs et bonnes pratiques', type: 'video', durationMin: 9, order: 1 },
            { id: 'l6-2-2', title: 'PrEP & PEP : La prévention médicalisée', type: 'pdf', durationMin: 15, order: 2 },
            { id: 'l6-2-3', title: 'U=U expliqué (Indétectable = Intransmissible)', type: 'video', durationMin: 7, order: 3 }
        ]},
        { id: 's6-3', title: 'Se faire tester & s’orienter', order: 3, lessons: [
            { id: 'l6-3-1', title: 'Où et comment se faire dépister ?', type: 'pdf', durationMin: 10, order: 1 },
            { id: 'l6-3-2', title: 'Le parcours de dépistage', type: 'video', durationMin: 6, order: 2 },
            { id: 'l6-3-3', title: 'Quiz final : cas pratiques', type: 'quiz', durationMin: 15, order: 3 }
        ]}
      ]
    }
];


let EVENTS: Event[] = [
  {
    id: 'evt1',
    title: 'First Man on the Moon',
    slug: 'first-man-on-the-moon',
    summary: 'NASA\'s Apollo 11 mission successfully lands the first humans on the Moon. Commander Neil Armstrong and lunar module pilot Buzz Aldrin land the Apollo Lunar Module Eagle. Armstrong becomes the first person to step onto the lunar surface.',
    dateISO: '1969-07-20',
    year: 1969,
    countryCode: 'US',
    themes: [THEMES[5], THEMES[7]],
    media: [{ id: 'm1', type: 'image', url: 'https://picsum.photos/seed/moon/800/600', caption: 'Buzz Aldrin on the Moon' }],
    sources: [{ id: 's1', label: 'NASA Archives', url: '#' }],
  },
  {
    id: 'evt2',
    title: 'Release of "Sgt. Pepper\'s Lonely Hearts Club Band"',
    slug: 'sgt-pepper-release',
    summary: 'The Beatles release their eighth studio album, a landmark in popular music history. It is often cited by critics as one of the most influential albums of all time, marking a defining moment in the psychedelic rock era.',
    dateISO: '1967-06-01',
    year: 1967,
    countryCode: 'GB',
    themes: [THEMES[1]],
    media: [{ id: 'm2', type: 'image', url: 'https://picsum.photos/seed/beatles/800/600', caption: 'Album cover art' }],
    sources: [{ id: 's2', label: 'Rolling Stone Review', url: '#' }],
  },
  {
    id: 'evt3',
    title: 'Fall of the Berlin Wall',
    slug: 'fall-of-berlin-wall',
    summary: 'The government of East Germany announced that all GDR citizens could visit West Germany and West Berlin. Crowds of East Germans crossed and climbed onto the Wall, joined by West Germans on the other side in a celebratory atmosphere.',
    dateISO: '1989-11-09',
    year: 1989,
    countryCode: 'DE',
    themes: [THEMES[4], THEMES[8]],
    media: [{ id: 'm3', type: 'image', url: 'https://picsum.photos/seed/berlin/800/600', caption: 'People celebrating at the Brandenburg Gate.' }],
    sources: [{ id: 's3', label: 'Historical Archives', url: '#' }],
  },
  {
    id: 'evt4',
    title: 'Premiere of "Star Wars"',
    slug: 'star-wars-premiere',
    summary: 'The original "Star Wars" film, later subtitled "Episode IV – A New Hope", is released in the United States. It becomes a blockbuster hit, has a significant impact on the film industry, and spawns a multi-billion dollar media franchise.',
    dateISO: '1977-05-25',
    year: 1977,
    countryCode: 'US',
    themes: [THEMES[2]],
    media: [{ id: 'm4', type: 'image', url: 'https://picsum.photos/seed/starwars/800/600', caption: 'Original movie poster' }],
    sources: [{ id: 's4', label: 'Box Office Mojo', url: '#' }],
  },
   {
    id: 'evt5',
    title: 'Discovery of Penicillin',
    slug: 'discovery-of-penicillin',
    summary: 'Scottish physician and microbiologist Alexander Fleming discovers the antibiotic substance penicillin from the fungus Penicillium notatum. This discovery would revolutionize medicine and save millions of lives.',
    dateISO: '1928-09-28',
    year: 1928,
    countryCode: 'GB',
    themes: [THEMES[5]],
    media: [{ id: 'm5', type: 'image', url: 'https://picsum.photos/seed/science/800/600', caption: 'Penicillium notatum culture' }],
    sources: [{ id: 's5', label: 'Nobel Prize Foundation', url: '#' }],
  },
  {
    id: 'evt6',
    title: 'The Renaissance',
    slug: 'the-renaissance',
    summary: 'A period of intense artistic, cultural, and intellectual revival in Europe, beginning in Italy. The Renaissance saw the flourishing of figures like Leonardo da Vinci, Michelangelo, and Raphael, and marked the transition from the Middle Ages to modernity.',
    period: '14th-17th Century',
    countryCode: 'IT',
    themes: [THEMES[0], THEMES[6], THEMES[7]],
    media: [{ id: 'm6', type: 'image', url: 'https://picsum.photos/seed/renaissance/800/600', caption: 'Mona Lisa by Leonardo da Vinci' }],
    sources: [{ id: 's6', label: 'Encyclopedia Britannica', url: '#' }],
  },
    {
    id: 'evt7',
    title: 'Publication of "One Hundred Years of Solitude"',
    slug: 'one-hundred-years-of-solitude',
    summary: 'Gabriel García Márquez publishes his magnum opus, a landmark novel of the Latin American Boom. It tells the multi-generational story of the Buendía family, whose patriarch, José Arcadio Buendía, founds the town of Macondo.',
    dateISO: '1967-05-30',
    year: 1967,
    countryCode: 'CO',
    themes: [THEMES[3]],
    media: [{ id: 'm7', type: 'image', url: 'https://picsum.photos/seed/books/800/600', caption: 'First edition cover' }],
    sources: [{ id: 's7', label: 'The New York Times Review', url: '#' }],
  },
  {
    id: 'evt8',
    title: 'The 1995 Rugby World Cup Final',
    slug: '1995-rugby-world-cup',
    summary: 'South Africa defeats New Zealand in a historic final. The event is remembered as a moment of national unity, with President Nelson Mandela presenting the trophy to captain Francois Pienaar, both wearing Springbok jerseys.',
    dateISO: '1995-06-24',
    year: 1995,
    countryCode: 'ZA',
    themes: [THEMES[9], THEMES[4]],
    media: [{ id: 'm8', type: 'image', url: 'https://picsum.photos/seed/rugby/800/600', caption: 'Nelson Mandela and Francois Pienaar' }],
    sources: [{ id: 's8', label: 'World Rugby Museum', url: '#' }],
  },
  {
    id: 'evt9',
    title: 'Discovery of the "Lucy" fossil',
    slug: 'discovery-of-lucy-fossil',
    summary: 'Donald Johanson discovers the skeleton of an Australopithecus afarensis nicknamed Lucy in Hadar, Ethiopia, dated to about 3.2 million years ago.',
    dateISO: '1974-11-24',
    year: 1974,
    countryCode: 'ET',
    themes: [THEMES[5], THEMES[6]],
    media: [{ id: 'm9', type: 'image', url: 'https://picsum.photos/seed/lucy/800/600', caption: 'The reconstructed skeleton of Lucy.' }],
    sources: [{ id: 's9', label: 'eFossils.org', url: '#' }],
  },
  {
    id: 'evt10',
    title: 'Independence of Ghana',
    slug: 'independence-of-ghana',
    summary: 'Ghana becomes the first sub-Saharan African state to gain independence, under the leadership of Kwame Nkrumah.',
    dateISO: '1957-03-06',
    year: 1957,
    countryCode: 'GH',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm10', type: 'image', url: 'https://picsum.photos/seed/ghana/800/600', caption: 'Kwame Nkrumah declaring independence.' }],
    sources: [{ id: 's10', label: 'National Archives', url: '#' }],
  },
  {
    id: 'evt11',
    title: 'Battle of Adwa',
    slug: 'battle-of-adwa',
    summary: 'Emperor Menelik II of Ethiopia defeats the invading Italian forces at Adwa, a pan-African symbol of independence.',
    dateISO: '1896-03-01',
    year: 1896,
    countryCode: 'ET',
    themes: [THEMES[0], THEMES[7]],
    media: [{ id: 'm11', type: 'image', url: 'https://picsum.photos/seed/adwa/800/600', caption: 'Painting depicting the Battle of Adwa.' }],
    sources: [{ id: 's11', label: 'Historical Sources', url: '#' }],
  },
  {
    id: 'evt12',
    title: 'Proclamation of the Republic of South Africa',
    slug: 'proclamation-republic-of-south-africa',
    summary: 'The country leaves the Commonwealth and becomes a republic under the apartheid regime.',
    dateISO: '1961-05-31',
    year: 1961,
    countryCode: 'ZA',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm12', type: 'image', url: 'https://picsum.photos/seed/sa-republic/800/600', caption: 'State ceremony.' }],
    sources: [{ id: 's12', label: 'SA History Online', url: '#' }],
  },
  {
    id: 'evt13',
    title: 'Release of Nelson Mandela',
    slug: 'release-of-nelson-mandela',
    summary: 'After 27 years in prison, Nelson Mandela is released from Victor Verster Prison.',
    dateISO: '1990-02-11',
    year: 1990,
    countryCode: 'ZA',
    themes: [THEMES[7], THEMES[8]],
    media: [{ id: 'm13', type: 'image', url: 'https://picsum.photos/seed/mandela/800/600', caption: 'Nelson Mandela upon his release.' }],
    sources: [{ id: 's13', label: 'Nelson Mandela Foundation', url: '#' }],
  },
  {
    id: 'evt14',
    title: 'First flight of African satellite NILESAT 101',
    slug: 'nilesat-101-launch',
    summary: 'Launch of the first African telecommunications satellite from Kourou by Ariane 4.',
    dateISO: '1998-04-28',
    year: 1998,
    countryCode: 'EG',
    themes: [THEMES[5]],
    media: [{ id: 'm14', type: 'image', url: 'https://picsum.photos/seed/nilesat/800/600', caption: 'Ariane 4 rocket launch.' }],
    sources: [{ id: 's14', label: 'Arianespace', url: '#' }],
  },
  {
    id: 'evt15',
    title: 'Signing of the OAU Charter',
    slug: 'oau-charter-signing',
    summary: '32 African heads of state sign the founding charter of the Organization of African Unity in Addis Ababa.',
    dateISO: '1963-05-25',
    year: 1963,
    countryCode: 'ET',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm15', type: 'image', url: 'https://picsum.photos/seed/oau/800/600', caption: 'The founding members of the OAU.' }],
    sources: [{ id: 's15', label: 'African Union Archives', url: '#' }],
  },
  {
    id: 'evt16',
    title: 'Mansa Musa\'s Pilgrimage to Mecca (Departure)',
    slug: 'mansa-musa-pilgrimage',
    summary: 'Emperor Mansa Musa of Mali begins his famous pilgrimage, distributing so much gold along the way that he devalued it in Cairo for years.',
    dateISO: '1324-07-27',
    year: 1324,
    countryCode: 'ML',
    themes: [THEMES[0], THEMES[7]],
    media: [{ id: 'm16', type: 'image', url: 'https://picsum.photos/seed/mansa-musa/800/600', caption: 'Catalan Atlas depiction of Mansa Musa.' }],
    sources: [{ id: 's16', label: 'Ancient History Encyclopedia', url: '#' }],
  },
  {
    id: 'evt17',
    title: 'First Human Heart Transplant',
    slug: 'first-human-heart-transplant',
    summary: 'Dr. Christiaan Barnard performs the world\'s first human-to-human heart transplant on Louis Washkansky at Groote Schuur Hospital in Cape Town.',
    dateISO: '1967-12-03',
    year: 1967,
    countryCode: 'ZA',
    themes: [THEMES[5], THEMES[7]],
    media: [{ id: 'm17', type: 'image', url: 'https://picsum.photos/seed/heart/800/600', caption: 'Dr. Christiaan Barnard.' }],
    sources: [{ id: 's17', label: 'Groote Schuur Hospital Archives', url: '#' }],
  },
  {
    id: 'evt18',
    title: 'Discovery of Timbuktu Manuscripts',
    slug: 'discovery-timbuktu-manuscripts',
    summary: 'An archaeological mission reveals the extent of the medieval Sahelian manuscripts in Timbuktu.',
    dateISO: '1896-01-15',
    year: 1896,
    countryCode: 'ML',
    themes: [THEMES[6], THEMES[3]],
    media: [{ id: 'm18', type: 'image', url: 'https://picsum.photos/seed/timbuktu/800/600', caption: 'Ancient manuscripts from Timbuktu.' }],
    sources: [{ id: 's18', label: 'UNESCO World Heritage', url: '#' }],
  },
  {
    id: 'evt19',
    title: 'Independence of Senegal',
    slug: 'independence-of-senegal',
    summary: 'Senegal proclaims its independence from France.',
    dateISO: '1960-04-04',
    year: 1960,
    countryCode: 'SN',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm19', type: 'image', url: 'https://picsum.photos/seed/senegal/800/600', caption: 'Independence celebrations in Dakar.' }],
    sources: [{ id: 's19', label: 'National Records', url: '#' }],
  },
  {
    id: 'evt20',
    title: 'Independence of the DRC',
    slug: 'independence-of-drc',
    summary: 'The Congo gains its independence, and Patrice Lumumba becomes the first Prime Minister.',
    dateISO: '1960-06-30',
    year: 1960,
    countryCode: 'CD',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm20', type: 'image', url: 'https://picsum.photos/seed/drc/800/600', caption: 'Patrice Lumumba giving a speech.' }],
    sources: [{ id: 's20', label: 'Historical Archives', url: '#' }],
  },
  {
    id: 'evt21',
    title: 'First World Festival of Black Arts (Dakar)',
    slug: 'first-world-festival-black-arts',
    summary: 'Inaugurated by Léopold Sédar Senghor, it brought together 45 countries to celebrate African arts and civilizations.',
    dateISO: '1966-04-01',
    year: 1966,
    countryCode: 'SN',
    themes: [THEMES[6]],
    media: [{ id: 'm21', type: 'image', url: 'https://picsum.photos/seed/dakar-festival/800/600', caption: 'Poster for the festival.' }],
    sources: [{ id: 's21', label: 'Cultural Archives', url: '#' }],
  },
  {
    id: 'evt22',
    title: 'Creation of FESPACO',
    slug: 'creation-of-fespaco',
    summary: 'Birth of the Panafrican Film and Television Festival of Ouagadougou.',
    dateISO: '1969-02-01',
    year: 1969,
    countryCode: 'BF',
    themes: [THEMES[2], THEMES[6]],
    media: [{ id: 'm22', type: 'image', url: 'https://picsum.photos/seed/fespaco/800/600', caption: 'FESPACO event.' }],
    sources: [{ id: 's22', label: 'FESPACO official website', url: '#' }],
  },
  {
    id: 'evt23',
    title: 'Death of Fela Kuti',
    slug: 'death-of-fela-kuti',
    summary: 'The pioneer of Afrobeat passes away in Lagos, leaving behind a major political and musical legacy.',
    dateISO: '1997-08-02',
    year: 1997,
    countryCode: 'NG',
    themes: [THEMES[1], THEMES[7]],
    media: [{ id: 'm23', type: 'image', url: 'https://picsum.photos/seed/fela-kuti/800/600', caption: 'Fela Kuti performing on stage.' }],
    sources: [{ id: 's23', label: 'Music History Archives', url: '#' }],
  },
  {
    id: 'evt24',
    title: 'Launch of M-Pesa',
    slug: 'launch-of-mpesa',
    summary: 'Safaricom launches M-Pesa, a mobile money transfer service that became a pan-African revolution.',
    dateISO: '2007-03-06',
    year: 2007,
    countryCode: 'KE',
    themes: [THEMES[5]],
    media: [{ id: 'm24', type: 'image', url: 'https://picsum.photos/seed/mpesa/800/600', caption: 'M-Pesa logo.' }],
    sources: [{ id: 's24', label: 'Safaricom Press Release', url: '#' }],
  },
  {
    id: 'evt25',
    title: 'First World Cup in Africa',
    slug: 'first-world-cup-africa',
    summary: 'Official opening of the 2010 FIFA World Cup at Soccer City in Johannesburg.',
    dateISO: '2010-06-11',
    year: 2010,
    countryCode: 'ZA',
    themes: [THEMES[9], THEMES[0]],
    media: [{ id: 'm25', type: 'image', url: 'https://picsum.photos/seed/worldcup-sa/800/600', caption: 'Soccer City stadium during the opening ceremony.' }],
    sources: [{ id: 's25', label: 'FIFA Archives', url: '#' }],
  },
  {
    id: 'evt26',
    title: 'Assassination of Thomas Sankara',
    slug: 'assassination-of-thomas-sankara',
    summary: 'The revolutionary president is killed during a coup led by Blaise Compaoré.',
    dateISO: '1987-10-15',
    year: 1987,
    countryCode: 'BF',
    themes: [THEMES[7], THEMES[0]],
    media: [{ id: 'm26', type: 'image', url: 'https://picsum.photos/seed/sankara/800/600', caption: 'Thomas Sankara.' }],
    sources: [{ id: 's26', label: 'Historical Records', url: '#' }],
  },
  {
    id: 'evt27',
    title: 'Nobel Peace Prize for Wangari Maathai',
    slug: 'nobel-peace-prize-wangari-maathai',
    summary: 'The environmental activist receives the Nobel Prize for her Green Belt Movement.',
    dateISO: '2004-12-10',
    year: 2004,
    countryCode: 'KE',
    themes: [THEMES[7], THEMES[8]],
    media: [{ id: 'm27', type: 'image', url: 'https://picsum.photos/seed/maathai/800/600', caption: 'Wangari Maathai with her Nobel medal.' }],
    sources: [{ id: 's27', label: 'Nobel Prize Foundation', url: '#' }],
  },
  {
    id: 'evt28',
    title: 'Inauguration of the Great Mosque of Dakar',
    slug: 'inauguration-great-mosque-dakar',
    summary: 'The Great Mosque of Dakar is inaugurated, a symbol of an open Senegalese Islam.',
    dateISO: '1964-03-27',
    year: 1964,
    countryCode: 'SN',
    themes: [THEMES[6]],
    media: [{ id: 'm28', type: 'image', url: 'https://picsum.photos/seed/dakar-mosque/800/600', caption: 'The Great Mosque of Dakar.' }],
    sources: [{ id: 's28', label: 'Architectural Digest', url: '#' }],
  },
  {
    id: 'evt29',
    title: 'Founding of the African Union',
    slug: 'founding-of-the-african-union',
    summary: 'The extraordinary summit of the Organisation of African Unity adopts the "Sirte Declaration" establishing the African Union.',
    dateISO: '1999-09-09',
    year: 1999,
    countryCode: 'LY',
    themes: [THEMES[4], THEMES[8]],
    media: [{ id: 'm29', type: 'image', url: 'https://picsum.photos/seed/au-founding/800/600', caption: 'OAU leaders at the Sirte summit.' }],
    sources: [{ id: 's29', label: 'African Union', url: '#' }],
  },
  {
    id: 'evt30',
    title: 'Battle of Blood River',
    slug: 'battle-of-blood-river',
    summary: 'Conflict between the Voortrekkers and the Zulus on the banks of the Ncome River, a founding event in the symbolism of the "Day of Reconciliation".',
    dateISO: '1838-12-16',
    year: 1838,
    countryCode: 'ZA',
    themes: [THEMES[0]],
    media: [{ id: 'm30', type: 'image', url: 'https://picsum.photos/seed/blood-river/800/600', caption: 'Depiction of the Battle of Blood River.' }],
    sources: [{ id: 's30', label: 'Wikipedia', url: '#' }],
  },
  {
    id: 'evt31',
    title: 'Thiaroye Massacre',
    slug: 'thiaroye-massacre',
    summary: 'Massacre of Senegalese Tirailleurs by the French army in Thiaroye-sur-Mer after the Second World War.',
    dateISO: '1944-12-01',
    year: 1944,
    countryCode: 'SN',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm31', type: 'image', url: 'https://picsum.photos/seed/thiaroye/800/600', caption: 'Memorial for the Thiaroye massacre.' }],
    sources: [{ id: 's31', label: 'Wikipedia', url: '#' }],
  },
  {
    id: 'evt32',
    title: 'Independence of Angola',
    slug: 'independence-of-angola',
    summary: 'Angola obtains its independence from Portugal after a long war of liberation.',
    dateISO: '1975-11-11',
    year: 1975,
    countryCode: 'AO',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm32', type: 'image', url: 'https://picsum.photos/seed/angola/800/600', caption: 'Independence celebrations in Luanda.' }],
    sources: [{ id: 's32', label: 'susinsight.com', url: '#' }],
  },
  {
    id: 'evt33',
    title: 'Independence of Mauritania',
    slug: 'independence-of-mauritania',
    summary: 'Mauritania declares its independence from France, with Moktar Ould Daddah as its first president.',
    dateISO: '1960-11-28',
    year: 1960,
    countryCode: 'MR',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm33', type: 'image', url: 'https://picsum.photos/seed/mauritania/800/600', caption: 'Independence day celebrations.' }],
    sources: [{ id: 's33', label: 'susinsight.com', url: '#' }],
  },
  {
    id: 'evt34',
    title: 'Berlin Conference Begins',
    slug: 'berlin-conference-begins',
    summary: 'A European conference that regulated European colonization and trade in Africa during the New Imperialism period, formalizing the "Scramble for Africa".',
    dateISO: '1884-11-15',
    year: 1884,
    countryCode: 'DE',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm34', type: 'image', url: 'https://picsum.photos/seed/berlin-conf/800/600', caption: 'Painting of the Berlin Conference of 1884.' }],
    sources: [{ id: 's34', label: 'Encyclopedia Britannica', url: '#' }],
  },
  {
    id: 'evt35',
    title: 'Independence of Kenya',
    slug: 'independence-of-kenya',
    summary: 'Kenya becomes independent from the United Kingdom, with Jomo Kenyatta as its first prime minister.',
    dateISO: '1963-12-12',
    year: 1963,
    countryCode: 'KE',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm35', type: 'image', url: 'https://picsum.photos/seed/kenya-indep/800/600', caption: 'Flag raising ceremony in Kenya.' }],
    sources: [{ id: 's35', label: 'susinsight.com', url: '#' }],
  },
  {
    id: 'evt36',
    title: 'Independence of Tanzania',
    slug: 'independence-of-tanzania',
    summary: 'Tanganyika gains independence from the United Kingdom. It would later unite with Zanzibar to form Tanzania.',
    dateISO: '1961-12-09',
    year: 1961,
    countryCode: 'TZ',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm36', type: 'image', url: 'https://picsum.photos/seed/tanzania/800/600', caption: 'Independence celebrations.' }],
    sources: [{ id: 's36', label: 'susinsight.com', url: '#' }],
  },
  {
    id: 'evt37',
    title: 'Independence of Nigeria',
    slug: 'independence-of-nigeria',
    summary: 'Nigeria gains its independence from the United Kingdom, becoming the most populous country in Africa.',
    dateISO: '1960-10-01',
    year: 1960,
    countryCode: 'NG',
    themes: [THEMES[0], THEMES[4]],
    media: [{ id: 'm37', type: 'image', url: 'https://picsum.photos/seed/nigeria-indep/800/600', caption: 'Nigerian flag being raised.' }],
    sources: [{ id: 's37', label: 'The Voice of Africa', url: '#' }],
  },
  {
    id: 'evt38',
    title: 'Death of Cheikh Anta Diop',
    slug: 'death-of-cheikh-anta-diop',
    summary: 'Senegalese historian, anthropologist, physicist, and politician who studied the human race\'s origins and pre-colonial African culture.',
    dateISO: '1986-02-07',
    year: 1986,
    countryCode: 'SN',
    themes: [THEMES[0], THEMES[7]],
    media: [{ id: 'm38', type: 'image', url: 'https://picsum.photos/seed/diop/800/600', caption: 'Cheikh Anta Diop.' }],
    sources: [{ id: 's38', label: 'Wikipedia', url: '#' }],
  },
  {
    id: 'evt39',
    title: 'World Afro Day',
    slug: 'world-afro-day',
    summary: 'Celebrates the beauty and dignity of Afro hair and combats hair discrimination. An international day observed annually on September 15 since 2017.',
    dateISO: '2017-09-15',
    year: 2017,
    countryCode: 'GB',
    themes: [THEMES[6], THEMES[8], THEMES[7]],
    media: [{ id: 'm39', type: 'image', url: 'https://picsum.photos/seed/afro/800/600', caption: 'Celebrating World Afro Day.' }],
    sources: [{ id: 's39', label: 'World Afro Day official site', url: '#' }],
  },
  {
    id: 'evt40',
    title: 'World AIDS Day',
    slug: 'world-aids-day',
    summary: 'An international day dedicated to raising awareness of the AIDS pandemic caused by the spread of HIV infection and mourning those who have died of the disease.',
    dateISO: '1988-12-01',
    year: 1988,
    countryCode: 'UN',
    themes: [THEMES[10], THEMES[5], THEMES[8]],
    media: [{ id: 'm40', type: 'image', url: 'https://picsum.photos/seed/aids/800/600', caption: 'The red ribbon, a symbol for solidarity.' }],
    sources: [{ id: 's40', label: 'World Health Organization (WHO)', url: '#' }],
  },
];

// Helper function to format dates as YYYY-MM-DD
const toYYYYMMDD = (date: Date): string => date.toISOString().split('T')[0];

// Dynamic dates for featured items to ensure they are always visible
const now = new Date();

const startDate1 = new Date(now);
startDate1.setDate(now.getDate() - 15);
const endDate1 = new Date(now);
endDate1.setDate(now.getDate() + 15);

const startDate2 = new Date(now);
startDate2.setDate(now.getDate() - 10);
const endDate2 = new Date(now);
endDate2.setDate(now.getDate() + 20);

const startDate3 = new Date(now);
startDate3.setDate(now.getDate() - 5);
const endDate3 = new Date(now);
endDate3.setDate(now.getDate() + 25);


export let FEATURED_ITEMS: FeaturedItem[] = [
  {
    id: 'feat1',
    title: 'World Afro Day',
    subtitle: 'Célébrez la beauté et la dignité des cheveux afro.',
    imageUrl: 'https://picsum.photos/seed/afroday/400/400',
    eventId: 'evt39',
    active: true,
    startDate: toYYYYMMDD(startDate1),
    endDate: toYYYYMMDD(endDate1),
    order: 1,
    ctaLabel: 'Découvrir le module',
    ctaTo: 'world-afro-day-15-septembre',
  },
  {
    id: 'feat2',
    title: 'Journée mondiale de lutte contre le sida',
    subtitle: 'Un module essentiel pour comprendre le VIH et les outils de prévention.',
    imageUrl: 'https://picsum.photos/seed/aidsday/400/400',
    eventId: 'evt40',
    active: true,
    startDate: toYYYYMMDD(startDate2),
    endDate: toYYYYMMDD(endDate2),
    order: 2,
    ctaLabel: 'S\'informer maintenant',
    ctaTo: 'vih-prevention-protection-1er-decembre',
  },
  {
    id: 'feat3',
    title: 'Lucy, notre ancêtre',
    subtitle: 'Explorez les origines de l\'humanité avec la découverte de Lucy.',
    imageUrl: 'https://picsum.photos/seed/lucyfeat/400/400',
    eventId: 'evt9',
    active: true,
    startDate: toYYYYMMDD(startDate3),
    endDate: toYYYYMMDD(endDate3),
    order: 3,
    ctaLabel: 'Remonter le temps',
    ctaTo: 'origins-of-humankind',
  }
];

// Link training modules to events (simulation of a database join)
EVENTS.forEach(event => {
    event.trainingModules = ALL_TRAINING_MODULES.filter(module => module.eventIds.includes(event.id));
});

export { EVENTS, ALL_TRAINING_MODULES, CREATORS, SPONSORS };