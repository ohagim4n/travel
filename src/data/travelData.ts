import type {
  Destination,
  DestinationCategory,
  GalleryPhoto,
  TravelExperience,
  WhyChooseUsItem,
} from '../types/travel';

export const DESTINATION_CATEGORIES: Array<'All' | DestinationCategory> = [
  'All',
  'Beaches',
  'Mountains',
  'Cities',
  'Nature',
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Cyclades, Mediterranean',
    category: 'Beaches',
    featured: true,
    shortDescription:
      'Sun-bleached Cycladic architecture perched gracefully above the deep indigo Aegean Sea.',
    description:
      'Carved into volcanic cliffs along the southern Aegean, Santorini pairs minimalist whitewashed forms with quiet sunset horizons, hidden volcanic coves, and centuries-old cliffside paths.',
    longDescription: [
      'Rising sheer from the submerged caldera of an ancient volcano, Santorini offers one of the most architectural coastlines in the Mediterranean. Cycladic stone domes and sunlit terraces cascade down dark basalt cliffs toward crystalline Aegean waters.',
      'Beyond the famed cliffside walkways of Oia and Imerovigli, quiet trails lead to remote volcanic vineyards, black-pebble coves, and bronze-age ruins preserved beneath ash for millennia.',
    ],
    image: '/images/travel/dest-santorini.jpg',
    bannerImage: '/images/travel/exp-coastal.jpg',
    gallery: [
      '/images/travel/dest-santorini.jpg',
      '/images/travel/exp-coastal.jpg',
      '/images/travel/dest-amalfi.jpg',
      '/images/travel/dest-seychelles.jpg',
    ],
    bestTime: 'May – October',
    duration: '4 – 6 Days',
    climate: 'Warm Dry Mediterranean · 22°C – 29°C',
    highlights: [
      'Private sunset sailing across the submerged volcanic caldera',
      'Dawn ridge walk along the cliffside trail between Fira and Oia',
      'Volcanic Assyrtiko vineyard tastings overlooking the sea',
      'Swimming inside secluded hot-spring coves off Nea Kameni',
    ],
    attractions: [
      {
        name: 'Oia Caldera Promenade',
        description:
          'Whitewashed marble walkways winding past sea-facing chapels and quiet panoramic terraces.',
      },
      {
        name: 'Ancient Akrotiri',
        description:
          'Remarkably preserved Minoan settlement offering a rare window into Bronze Age island life.',
      },
      {
        name: 'Ammoudi Bay',
        description:
          'A tranquil harbor tucked directly beneath crimson cliffs, ideal for late-afternoon swims.',
      },
      {
        name: 'Pyrgos Kallistis',
        description:
          'Hilltop medieval village with labyrinthine stone alleys and sweeping 360-degree island views.',
      },
    ],
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Kansai, East Asia',
    category: 'Cities',
    featured: true,
    shortDescription:
      'Quiet cedar temples, serene moss gardens, and timeless rituals steeped in heritage.',
    description:
      'Japan’s cultural heart invites unhurried mornings along stone-paved alleys, quiet reflection beneath towering bamboo groves, and refined artisanal traditions preserved across generations.',
    longDescription: [
      'Encircled by forested mountains on three sides, Kyoto moves at a contemplative rhythm shaped by centuries of craftsmanship, seasonal gardens, and wooden machiya townhouses.',
      'Early risers experience the city at its purest: mist drifting through cedar shrines at dawn, the gentle sound of bamboo leaves in Arashiyama, and tea masters preparing whisked matcha in centuries-old pavilions.',
    ],
    image: '/images/travel/dest-kyoto.jpg',
    bannerImage: '/images/travel/dest-kyoto.jpg',
    gallery: [
      '/images/travel/dest-kyoto.jpg',
      '/images/travel/exp-cultural.jpg',
      '/images/travel/exp-wilderness.jpg',
      '/images/travel/dest-ubud.jpg',
    ],
    bestTime: 'March – May & Oct – Nov',
    duration: '5 – 7 Days',
    climate: 'Crisp Four Seasons · 14°C – 23°C in Spring & Autumn',
    highlights: [
      'Dawn walk through Arashiyama bamboo forest before daybreak',
      'Private matcha ceremony inside a historic Higashiyama tea house',
      'Zen rock garden contemplation at Ryoan-ji and Saiho-ji',
      'Evening stroll along lantern-lit wooden lanes in Gion',
    ],
    attractions: [
      {
        name: 'Arashiyama Bamboo Grove',
        description:
          'Soaring emerald stalks framing tranquil mountain temple paths in western Kyoto.',
      },
      {
        name: 'Higashiyama District',
        description:
          'Preserved stone-paved lanes lined with cedar machiya homes, pottery studios, and pagodas.',
      },
      {
        name: 'Fushimi Inari Taisha',
        description:
          'Thousands of vermilion torii gates ascending silently through forested Mount Inari.',
      },
      {
        name: 'Philosopher’s Path',
        description:
          'A calm canal-side stone walkway shaded by cherry trees and connecting quiet hillside temples.',
      },
    ],
  },
  {
    id: 'zermatt',
    name: 'Zermatt',
    country: 'Switzerland',
    region: 'Valais Alps, Europe',
    category: 'Mountains',
    featured: true,
    shortDescription:
      'Crisp alpine air, car-free timber chalets, and mirror-still glacial lakes beneath iconic peaks.',
    description:
      'Tucked high within the Swiss Valais, Zermatt offers pure mountain stillness, dramatic ridgeline panoramas of the Matterhorn, and effortless access to scenic high-altitude rail routes.',
    longDescription: [
      'Accessible only by mountain railway, the car-free village of Zermatt preserves an atmosphere of quiet alpine clarity. Sun-weathered larch chalets sit beside rushing glacial streams beneath twenty-nine 4,000-meter summits.',
      'Whether traversing wildflower meadows toward Riffelsee in summer or ascending the Gornergrat ridge under crisp winter skies, every vista feels sculpted in monumental scale.',
    ],
    image: '/images/travel/dest-zermatt.jpg',
    bannerImage: '/images/travel/hero-world.jpg',
    gallery: [
      '/images/travel/dest-zermatt.jpg',
      '/images/travel/hero-world.jpg',
      '/images/travel/exp-alpine.jpg',
      '/images/travel/dest-dolomites.jpg',
    ],
    bestTime: 'June – Sept & Dec – March',
    duration: '4 – 5 Days',
    climate: 'Crisp High Alpine · 5°C – 18°C',
    highlights: [
      'Sunrise Matterhorn reflections at Riffelsee glacial tarn',
      'Gornergrat cogwheel railway ascent to 3,089 meters',
      'The Five Lakes high-alpine ridge walk above the timberline',
      'Evening dining in centuries-old Valais timber refuges',
    ],
    attractions: [
      {
        name: 'Gornergrat Ridge',
        description:
          'Panoramic alpine observatory surrounded by sweeping glaciers and the iconic Matterhorn face.',
      },
      {
        name: 'Riffelsee Glacial Lake',
        description:
          'Still high-mountain tarn famous for mirror-like morning reflections of alpine peaks.',
      },
      {
        name: 'Five Lakes Trail',
        description:
          'A signature nine-kilometer mountain route linking turquoise tarns across open ridgelines.',
      },
      {
        name: 'Hinterdorf Old Village',
        description:
          'Historic cluster of 16th-century timber barns perched on stone staddle foundations.',
      },
    ],
  },
  {
    id: 'amalfi-coast',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Campania, Mediterranean',
    category: 'Beaches',
    featured: true,
    shortDescription:
      'Sculpted limestone cliffs, terraced lemon groves, and tranquil turquoise coves.',
    description:
      'Stretching along southern Italy’s dramatic peninsula, the Amalfi Coast blends sunlit cliffside villages with calm Mediterranean waters and serene terraced gardens high above the sea.',
    longDescription: [
      'Where the Lattari Mountains plunge straight into the Tyrrhenian Sea, terraced lemon groves and pastel stone villas cling effortlessly to vertical limestone walls.',
      'From the lofty gardens of Ravello to secluded coves reachable only by wooden boat, the coastline rewards travelers who slow down to follow ancient mule tracks and coastal breezes.',
    ],
    image: '/images/travel/dest-amalfi.jpg',
    bannerImage: '/images/travel/exp-coastal.jpg',
    gallery: [
      '/images/travel/dest-amalfi.jpg',
      '/images/travel/exp-coastal.jpg',
      '/images/travel/exp-cultural.jpg',
      '/images/travel/dest-santorini.jpg',
    ],
    bestTime: 'May – June & September',
    duration: '5 – 6 Days',
    climate: 'Warm Coastal Sun · 21°C – 28°C',
    highlights: [
      'Walk the historic Sentiero degli Dei high coastal footpath',
      'Afternoon cruising past sea grottos and quiet coves off Positano',
      'Stroll the cliff-edge Terrace of Infinity at Villa Cimbrone',
      'Long lunches shaded by fragrant terraced lemon pergolas',
    ],
    attractions: [
      {
        name: 'Villa Cimbrone, Ravello',
        description:
          'Eleventh-century estate perched high above the Gulf of Salerno with serene marble gardens.',
      },
      {
        name: 'Sentiero degli Dei',
        description:
          'A breathtaking cliffside trail tracing panoramic ridgelines high above the coastline.',
      },
      {
        name: 'Amalfi Cloister of Paradise',
        description:
          'Moorish-inspired whitewashed courtyard showcasing serene medieval Mediterranean stonework.',
      },
      {
        name: 'Fiordo di Furore',
        description:
          'Dramatic coastal gorge framed by sheer limestone walls and clear emerald sea water.',
      },
    ],
  },
  {
    id: 'ubud',
    name: 'Ubud',
    country: 'Indonesia',
    region: 'Central Bali, Southeast Asia',
    category: 'Nature',
    featured: true,
    shortDescription:
      'Emerald terraced valleys, mist-draped jungle ridges, and restorative tropical calm.',
    description:
      'Set amidst Bali’s lush central highlands, Ubud slows time with morning mist drifting across sculptural rice terraces, quiet river gorges, and open-air architectural sanctuaries.',
    longDescription: [
      'Far removed from busy southern beaches, Ubud unfolds across emerald river valleys where bamboo canopies meet centuries-old stone carvings and terraced rice paddies fed by ancient water temples.',
      'Days here begin with golden dawn rays piercing the jungle mist and end in open-air timber pavilions listening to distant gamelan rhythms and flowing valley streams.',
    ],
    image: '/images/travel/dest-ubud.jpg',
    bannerImage: '/images/travel/dest-ubud.jpg',
    gallery: [
      '/images/travel/dest-ubud.jpg',
      '/images/travel/exp-wilderness.jpg',
      '/images/travel/dest-banff.jpg',
      '/images/travel/dest-iceland.jpg',
    ],
    bestTime: 'April – October',
    duration: '4 – 6 Days',
    climate: 'Warm Tropical Highlands · 23°C – 29°C',
    highlights: [
      'Sunrise stroll through quiet emerald rice terraces in Tegallalang',
      'Guided dawn walk along the verdant Campuhan Ridge trail',
      'Restorative open-air spa rituals overlooking the Ayung river gorge',
      'Visits to traditional stone-carving and batik artisan villages',
    ],
    attractions: [
      {
        name: 'Campuhan Ridge Walk',
        description:
          'Elevated grassy ridge path sweeping peacefully between twin tropical river valleys.',
      },
      {
        name: 'Tegallalang Rice Terraces',
        description:
          'Sculptural layered paddies catching warm golden morning sunbeams and highland mist.',
      },
      {
        name: 'Tirta Empul Water Temple',
        description:
          'Sacred mountain-spring sanctuary featuring serene carved stone courtyards and koi ponds.',
      },
      {
        name: 'Sayan Valley Overlook',
        description:
          'Dramatic forested canyon offering tranquil views over the winding Ayung River.',
      },
    ],
  },
  {
    id: 'lofoten',
    name: 'Lofoten Islands',
    country: 'Norway',
    region: 'Nordland, Arctic Circle',
    category: 'Mountains',
    featured: true,
    shortDescription:
      'Jagged granite spires rising cleanly out of mirror-calm Arctic fjords under soft northern light.',
    description:
      'Above the Arctic Circle, the Lofoten archipelago reveals raw Nordic grandeur—silent fjords, minimalist timber coastal cabins, white-sand arctic beaches, and luminous midnight horizons.',
    longDescription: [
      'Stretching into the Norwegian Sea, the Lofoten wall of jagged granite peaks rises directly from glassy glacial fjords, softened by surprisingly mild Gulf Stream currents.',
      'Minimalist fishermen’s cabins perched on wooden stilts frame views of Arctic surf and silent peaks, offering glowing midnight sun in summer and dancing aurora skies through winter.',
    ],
    image: '/images/travel/dest-lofoten.jpg',
    bannerImage: '/images/travel/dest-lofoten.jpg',
    gallery: [
      '/images/travel/dest-lofoten.jpg',
      '/images/travel/hero-world.jpg',
      '/images/travel/exp-alpine.jpg',
      '/images/travel/dest-iceland.jpg',
    ],
    bestTime: 'June – Aug & Sept – March',
    duration: '5 – 7 Days',
    climate: 'Crisp Nordic Coastal · 4°C – 15°C',
    highlights: [
      'Reinebringen ridge climb overlooking fjord islands at midnight sun',
      'Silent sea kayaking through glassy granite fjord inlets',
      'Arctic white-sand beach walks at Haukland and Uttakleiv',
      'Aurora borealis viewing from secluded coastal timber cabins',
    ],
    attractions: [
      {
        name: 'Reinefjord & Reinebringen',
        description:
          'Iconic steep ridge trail opening onto sweeping views of peaks, bridges, and quiet bays.',
      },
      {
        name: 'Nusfjord Fishing Hamlet',
        description:
          'One of Norway’s oldest preserved wooden coastal settlements tucked inside a granite cove.',
      },
      {
        name: 'Haukland Beach',
        description:
          'Crescent of pale Arctic sand framed by steep dark mountain walls and turquoise water.',
      },
      {
        name: 'Henningsvær Harbor',
        description:
          'Charming island village connected by stone causeways, galleries, and wood-fired bakeries.',
      },
    ],
  },
  {
    id: 'dolomites',
    name: 'Dolomites',
    country: 'Italy',
    region: 'South Tyrol, Northern Alps',
    category: 'Mountains',
    featured: false,
    shortDescription:
      'Pale limestone spires and high alpine meadows glowing warm rose at dusk.',
    description:
      'Rising dramatically across northern Italy, the Dolomites pair sculpted vertical ridgelines with tranquil emerald meadows, winding high passes, and minimalist alpine refuges.',
    longDescription: [
      'Known locally as the Pale Mountains, the Dolomites shift color from cool silver at dawn to warm alpenglow coral as late-afternoon sun brushes across sheer dolomitic towers.',
      'From the dramatic knife-edge ridge of Seceda to calm forest tarns around Lago di Braies, every high trail balances raw geology with warm Tyrolean hospitality.',
    ],
    image: '/images/travel/dest-dolomites.jpg',
    bannerImage: '/images/travel/exp-alpine.jpg',
    gallery: [
      '/images/travel/dest-dolomites.jpg',
      '/images/travel/exp-alpine.jpg',
      '/images/travel/hero-world.jpg',
      '/images/travel/dest-zermatt.jpg',
    ],
    bestTime: 'June – October',
    duration: '4 – 6 Days',
    climate: 'Crisp Mountain Sun · 8°C – 20°C',
    highlights: [
      'Early morning ridge walk across Alpe di Seceda’s sculpted Odle spires',
      'Sunrise rowing on mirror-still turquoise waters of Lago di Braies',
      'Panoramic cableway ascent across Sass Pordoi plateau',
      'Cycling scenic high-altitude passes through Val Gardena',
    ],
    attractions: [
      {
        name: 'Alpe di Seceda',
        description:
          'Dramatic sloping alpine pasture ending abruptly in towering jagged limestone needles.',
      },
      {
        name: 'Tre Cime di Lavaredo',
        description:
          'Three monumental freestanding limestone pillars anchoring a sweeping high-altitude loop.',
      },
      {
        name: 'Alpe di Siusi',
        description:
          'Europe’s largest high alpine meadow dotted with quiet wooden hay barns and wildflower trails.',
      },
      {
        name: 'Lago di Carezza',
        description:
          'Glacial forest lake reflecting dense spruce woods and the Latemar mountain range.',
      },
    ],
  },
  {
    id: 'seychelles',
    name: 'La Digue',
    country: 'Seychelles',
    region: 'Inner Islands, Indian Ocean',
    category: 'Beaches',
    featured: false,
    shortDescription:
      'Sculpted granite monoliths, quiet bicycle trails, and untouched crystal Indian Ocean bays.',
    description:
      'Free of rush and high-rise development, La Digue pairs monumental rose-granite boulders with powdery coral coves, lush takamaka forests, and slow bicycle paths.',
    longDescription: [
      'Time on La Digue moves at bicycle pace along narrow shaded lanes winding beneath coconut palms and ancient tropical forests.',
      'At Anse Source d’Argent and Grand Anse, weathered granite boulders meet shallow aquamarine lagoons protected by vibrant offshore coral reefs.',
    ],
    image: '/images/travel/dest-seychelles.jpg',
    bannerImage: '/images/travel/exp-coastal.jpg',
    gallery: [
      '/images/travel/dest-seychelles.jpg',
      '/images/travel/exp-coastal.jpg',
      '/images/travel/dest-amalfi.jpg',
      '/images/travel/dest-santorini.jpg',
    ],
    bestTime: 'April – May & Oct – Nov',
    duration: '5 – 7 Days',
    climate: 'Warm Tropical Breeze · 26°C – 30°C',
    highlights: [
      'Early morning cycling past coastal granite coves and palm groves',
      'Snorkeling clear coral reefs around nearby Coco and Félicité islands',
      'Forest trail hikes up Nid d’Aigle for panoramic archipelago views',
      'Sunset stillness along smooth granite headlands at Anse Source d’Argent',
    ],
    attractions: [
      {
        name: 'Anse Source d’Argent',
        description:
          'Sculptural granite boulders framing calm, reef-sheltered turquoise tidal lagoons.',
      },
      {
        name: 'Veuve Nature Reserve',
        description:
          'Protected coastal forest sanctuary sheltering rare paradise flycatchers and ancient trees.',
      },
      {
        name: 'Anse Marron Trail',
        description:
          'Guided coastal scramble leading to secluded natural rock pools on the southern tip.',
      },
      {
        name: 'Nid d’Aigle Summit',
        description:
          'Highest ridge on the island offering serene views across neighboring granite peaks.',
      },
    ],
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Estremadura, Atlantic Coast',
    category: 'Cities',
    featured: false,
    shortDescription:
      'Sun-washed limestone hills, ceramic tilework, and quiet Atlantic light across seven ridges.',
    description:
      'Built over seven sunlit hills facing the wide Tagus estuary, Lisbon balances centuries of maritime heritage with contemporary design studios, quiet miradouros, and effortless Atlantic warmth.',
    longDescription: [
      'Every turn through Alfama or Príncipe Real reveals weathered limestone staircases, hand-painted azulejo facades, and sunlit viewpoints where the city opens toward the Atlantic horizon.',
      'Lisbon rewards slow afternoons: lingering under jacaranda trees, riding vintage timber trams along cobbled slopes, and watching golden twilight settle across terracotta rooftops.',
    ],
    image: '/images/travel/dest-lisbon.jpg',
    bannerImage: '/images/travel/exp-cultural.jpg',
    gallery: [
      '/images/travel/dest-lisbon.jpg',
      '/images/travel/exp-cultural.jpg',
      '/images/travel/dest-marrakech.jpg',
      '/images/travel/dest-amalfi.jpg',
    ],
    bestTime: 'April – June & Sept – Oct',
    duration: '4 – 5 Days',
    climate: 'Mild Atlantic Sun · 19°C – 26°C',
    highlights: [
      'Golden-hour viewpoints from Miradouro de Santa Luzia and Senhora do Monte',
      'Architectural morning walk through historic Alfama and Chiado',
      'Day excursion to misty cedar palaces and coastal cliffs of Sintra',
      'Independent ceramic, linen, and design ateliers in Príncipe Real',
    ],
    attractions: [
      {
        name: 'Alfama Old Quarter',
        description:
          'Labyrinth of whitewashed alleys, stone arches, and quiet viewpoints overlooking the Tagus.',
      },
      {
        name: 'Jerónimos Cloisters',
        description:
          'Masterpiece of intricately carved pale limestone celebrating maritime craftsmanship.',
      },
      {
        name: 'Príncipe Real Gardens',
        description:
          'Leafy nineteenth-century neighborhood filled with independent galleries and calm cafés.',
      },
      {
        name: 'Sintra Coastal Cliffs',
        description:
          'Forested hills and dramatic Atlantic headlands just thirty minutes west of the city.',
      },
    ],
  },
  {
    id: 'marrakech',
    name: 'Marrakech',
    country: 'Morocco',
    region: 'Haouz Plains, North Africa',
    category: 'Cities',
    featured: false,
    shortDescription:
      'Tranquil rose-terracotta courtyards, sculpted plasterwork, and serene desert-edge light.',
    description:
      'Behind rose-clay walls and carved cedar doors, Marrakech unveils serene courtyard riads, cool marble reflecting pools, and timeless craft traditions framed by the snow-tipped High Atlas.',
    longDescription: [
      'Marrakech is a study in contrast between vibrant medina lanes and the extraordinary calm of inner riads—where citrus trees, geometric tilework, and tranquil water basins offer instant stillness.',
      'Just beyond the city, pale desert plateaus and high Atlas valleys reveal stark architectural kasbahs and warm star-filled evenings.',
    ],
    image: '/images/travel/dest-marrakech.jpg',
    bannerImage: '/images/travel/exp-cultural.jpg',
    gallery: [
      '/images/travel/dest-marrakech.jpg',
      '/images/travel/exp-cultural.jpg',
      '/images/travel/dest-lisbon.jpg',
      '/images/travel/dest-santorini.jpg',
    ],
    bestTime: 'March – May & Oct – Nov',
    duration: '4 – 5 Days',
    climate: 'Warm Arid Sun · 21°C – 28°C',
    highlights: [
      'Quiet morning tea beside a citrus-lined courtyard reflecting pool',
      'Private guided exploration of historic medina architecture and leathercraft',
      'Botanical serenity inside Jardin Majorelle and Le Jardin Secret',
      'Sunset excursion into the stone desert plateaus of Agafay',
    ],
    attractions: [
      {
        name: 'Ben Youssef Madrasa',
        description:
          'Exquisite 14th-century courtyard showcasing carved cedarwood, stucco, and calm marble.',
      },
      {
        name: 'Le Jardin Secret',
        description:
          'Restored Islamic courtyard gardens tucked quietly inside the historic medina walls.',
      },
      {
        name: 'Bahia Palace Courtyards',
        description:
          'Sunlit suites of hand-painted cedar ceilings and peaceful orange-blossom gardens.',
      },
      {
        name: 'Agafay Stone Desert',
        description:
          'Minimalist lunar landscape of pale dunes facing the distant High Atlas peaks.',
      },
    ],
  },
  {
    id: 'banff',
    name: 'Banff & Moraine',
    country: 'Canada',
    region: 'Canadian Rockies, Alberta',
    category: 'Nature',
    featured: false,
    shortDescription:
      'Glacial turquoise lakes framed by dense subalpine spruce forests and towering rock walls.',
    description:
      'Set deep inside Canada’s oldest national park, Banff blends mineral-rich glacial lakes, quiet evergreen valleys, and sweeping limestone peaks across untouched northern wilderness.',
    longDescription: [
      'Fed by fine rock flour ground beneath high-altitude glaciers, Moraine Lake and Lake Louise glow with an unmistakable deep mineral turquoise against dark subalpine pine.',
      'Early mornings along quiet lakeshore trails and Icefields Parkway viewpoints offer profound wilderness stillness on a monumental North American scale.',
    ],
    image: '/images/travel/dest-banff.jpg',
    bannerImage: '/images/travel/exp-wilderness.jpg',
    gallery: [
      '/images/travel/dest-banff.jpg',
      '/images/travel/exp-wilderness.jpg',
      '/images/travel/hero-world.jpg',
      '/images/travel/dest-iceland.jpg',
    ],
    bestTime: 'June – September',
    duration: '4 – 6 Days',
    climate: 'Crisp Boreal Summer · 10°C – 21°C',
    highlights: [
      'First-light stillness at Moraine Lake’s Valley of the Ten Peaks',
      'Scenic drive along the Icefields Parkway past hanging glaciers',
      'Canoeing across silent turquoise waters beneath spruce forests',
      'High-country wildflower walks above Lake Louise',
    ],
    attractions: [
      {
        name: 'Moraine Lake',
        description:
          'Iconic glacially fed lake cradled directly beneath ten towering jagged Rockies summits.',
      },
      {
        name: 'Peyto Lake Overlook',
        description:
          'Elevated alpine viewpoint overlooking a dramatic wolf-shaped turquoise valley basin.',
      },
      {
        name: 'Johnston Canyon',
        description:
          'Moss-lined limestone gorge featuring suspended walkways beside cascading glacial waterfalls.',
      },
      {
        name: 'Lake Agnes Tea House',
        description:
          'Historic timber cabin reached via a serene forest climb above Lake Louise.',
      },
    ],
  },
  {
    id: 'iceland',
    name: 'Skógafoss & South Coast',
    country: 'Iceland',
    region: 'Suðurland, North Atlantic',
    category: 'Nature',
    featured: false,
    shortDescription:
      'Basalt waterfalls, black volcanic shores, and misty emerald moss plains at the edge of the Arctic.',
    description:
      'Along Iceland’s windswept southern coast, thundering glacial waterfalls plunge over ancient sea cliffs beside velvety green moss fields and endless black basalt sands.',
    longDescription: [
      'Shaped by fire, ice, and North Atlantic storms, southern Iceland strips the landscape down to raw architectural elements: columnar basalt, mist-veiled cascades, and wide volcanic horizons.',
      'Standing at the base of Skógafoss as sunlit mist rises into crisp air captures the quiet majesty of untouched northern nature.',
    ],
    image: '/images/travel/dest-iceland.jpg',
    bannerImage: '/images/travel/exp-wilderness.jpg',
    gallery: [
      '/images/travel/dest-iceland.jpg',
      '/images/travel/dest-lofoten.jpg',
      '/images/travel/exp-wilderness.jpg',
      '/images/travel/dest-banff.jpg',
    ],
    bestTime: 'June – September & Feb – March',
    duration: '5 – 6 Days',
    climate: 'Crisp Subpolar Maritime · 5°C – 14°C',
    highlights: [
      'Early morning walk beneath the 60-meter curtain of Skógafoss',
      'Tracing quiet black-sand beaches and sea stacks around Vík',
      'Hiking the mist-draped Fimmvörðuháls waterfall trail above the plateau',
      'Soaking in remote geothermal mineral pools under northern twilight',
    ],
    attractions: [
      {
        name: 'Skógafoss Waterfall',
        description:
          'Monumental 25-meter-wide cascade dropping cleanly over former coastal cliffs.',
      },
      {
        name: 'Reynisfjara Basalt Shore',
        description:
          'Geometric volcanic columns rising above sweeping black-pebble Atlantic beaches.',
      },
      {
        name: 'Fjaðrárgljúfur Canyon',
        description:
          'Winding serpentine canyon carpeted in bright emerald moss and clear glacial streams.',
      },
      {
        name: 'Jökulsárlón Glacier Lagoon',
        description:
          'Silent tidal lagoon filled with drifting luminous icebergs breaking from Vatnajökull.',
      },
    ],
  },
];

export const FEATURED_DESTINATIONS = DESTINATIONS.filter((item) => item.featured);

export const TRAVEL_EXPERIENCES: TravelExperience[] = [
  {
    id: 'coastal-escapes',
    title: 'Coastal & Island Escapes',
    subtitle: 'Sea & Horizon',
    description:
      'Sail secluded Mediterranean coves, stay along sculpted limestone cliffs, and unwind to unhurried coastal rhythms.',
    image: '/images/travel/exp-coastal.jpg',
    category: 'Beaches',
    iconName: 'waves',
  },
  {
    id: 'alpine-expeditions',
    title: 'Alpine & Mountain Expeditions',
    subtitle: 'Peaks & Altitude',
    description:
      'Traverse high-altitude ridges, stay in architectural timber refuges, and breathe crisp stillness above the clouds.',
    image: '/images/travel/exp-alpine.jpg',
    category: 'Mountains',
    iconName: 'mountain',
  },
  {
    id: 'cultural-journeys',
    title: 'Cultural & Heritage Journeys',
    subtitle: 'Art & Architecture',
    description:
      'Step inside historic stone quarters, timeless temples, and living artisanal studios shaped over centuries.',
    image: '/images/travel/exp-cultural.jpg',
    category: 'Cities',
    iconName: 'landmark',
  },
  {
    id: 'wilderness-retreats',
    title: 'Wilderness & Nature Retreats',
    subtitle: 'Forests & Fjords',
    description:
      'Reconnect with quiet emerald valleys, mirror-still glacial lakes, and restorative sanctuaries immersed in nature.',
    image: '/images/travel/exp-wilderness.jpg',
    category: 'Nature',
    iconName: 'trees',
  },
];

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    id: 'curated-places',
    title: 'Handpicked Destinations',
    description:
      'Every destination is thoughtfully selected for architectural character, natural beauty, and authentic sense of place.',
    iconName: 'compass',
  },
  {
    id: 'intentional-pacing',
    title: 'Unhurried Pacing',
    description:
      'We champion depth over checklists—giving you space to linger, observe, and experience each region naturally.',
    iconName: 'sparkles',
  },
  {
    id: 'global-perspective',
    title: 'Local Perspective',
    description:
      'Seasonal guidance, hidden viewpoints, and cultural context curated across continents for discerning explorers.',
    iconName: 'globe',
  },
  {
    id: 'verified-clarity',
    title: 'Effortless Clarity',
    description:
      'Minimal clutter and reliable insights on ideal travel windows, key highlights, and unforgettable routes.',
    iconName: 'shield',
  },
];

export const TRAVEL_STATS = [
  { value: '120+', label: 'Curated Destinations' },
  { value: '42', label: 'Countries Explored' },
  { value: '4', label: 'Signature Terrains' },
  { value: '98%', label: 'Traveler Satisfaction' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-hero',
    title: 'Dawn Mirror Over Alpine Tarn',
    location: 'Valais Alps',
    country: 'Switzerland',
    category: 'Mountains',
    image: '/images/travel/hero-world.jpg',
    destinationId: 'zermatt',
    orientation: 'landscape',
  },
  {
    id: 'gal-santorini',
    title: 'Cycladic Limestone & Aegean Light',
    location: 'Oia, Santorini',
    country: 'Greece',
    category: 'Beaches',
    image: '/images/travel/dest-santorini.jpg',
    destinationId: 'santorini',
    orientation: 'portrait',
  },
  {
    id: 'gal-kyoto',
    title: 'Morning Mist in Bamboo Sanctuary',
    location: 'Arashiyama, Kyoto',
    country: 'Japan',
    category: 'Cities',
    image: '/images/travel/dest-kyoto.jpg',
    destinationId: 'kyoto',
    orientation: 'portrait',
  },
  {
    id: 'gal-coastal',
    title: 'Anchored in Turquoise Stillness',
    location: 'Mediterranean Cove',
    country: 'Italy',
    category: 'Beaches',
    image: '/images/travel/exp-coastal.jpg',
    destinationId: 'amalfi-coast',
    orientation: 'landscape',
  },
  {
    id: 'gal-lofoten',
    title: 'Granite Peaks Above Arctic Water',
    location: 'Reinefjord, Lofoten',
    country: 'Norway',
    category: 'Mountains',
    image: '/images/travel/dest-lofoten.jpg',
    destinationId: 'lofoten',
    orientation: 'portrait',
  },
  {
    id: 'gal-ubud',
    title: 'Emerald Terraces at First Light',
    location: 'Tegallalang, Ubud',
    country: 'Indonesia',
    category: 'Nature',
    image: '/images/travel/dest-ubud.jpg',
    destinationId: 'ubud',
    orientation: 'portrait',
  },
  {
    id: 'gal-dolomites',
    title: 'Odle Ridges at Alpe di Seceda',
    location: 'South Tyrol',
    country: 'Italy',
    category: 'Mountains',
    image: '/images/travel/dest-dolomites.jpg',
    destinationId: 'dolomites',
    orientation: 'landscape',
  },
  {
    id: 'gal-lisbon',
    title: 'Golden Hour Along Steep Terraces',
    location: 'Alfama, Lisbon',
    country: 'Portugal',
    category: 'Cities',
    image: '/images/travel/dest-lisbon.jpg',
    destinationId: 'lisbon',
    orientation: 'portrait',
  },
  {
    id: 'gal-seychelles',
    title: 'Granite Monoliths & Coral Shallows',
    location: 'Anse Source d’Argent',
    country: 'Seychelles',
    category: 'Beaches',
    image: '/images/travel/dest-seychelles.jpg',
    destinationId: 'seychelles',
    orientation: 'portrait',
  },
  {
    id: 'gal-banff',
    title: 'Valley of the Ten Peaks',
    location: 'Moraine Lake, Banff',
    country: 'Canada',
    category: 'Nature',
    image: '/images/travel/dest-banff.jpg',
    destinationId: 'banff',
    orientation: 'landscape',
  },
  {
    id: 'gal-marrakech',
    title: 'Quiet Geometry of Inner Courtyards',
    location: 'Medina, Marrakech',
    country: 'Morocco',
    category: 'Cities',
    image: '/images/travel/dest-marrakech.jpg',
    destinationId: 'marrakech',
    orientation: 'portrait',
  },
  {
    id: 'gal-cultural',
    title: 'Sunlit Travertine & Olive Shade',
    location: 'Ravello Colonnade',
    country: 'Italy',
    category: 'Cities',
    image: '/images/travel/exp-cultural.jpg',
    destinationId: 'amalfi-coast',
    orientation: 'landscape',
  },
  {
    id: 'gal-iceland',
    title: 'Glacial Mist at Skógafoss',
    location: 'Suðurland',
    country: 'Iceland',
    category: 'Nature',
    image: '/images/travel/dest-iceland.jpg',
    destinationId: 'iceland',
    orientation: 'portrait',
  },
  {
    id: 'gal-wilderness',
    title: 'Evergreen Silence at Sunrise',
    location: 'Nordic Valley Reserve',
    country: 'Norway',
    category: 'Nature',
    image: '/images/travel/exp-wilderness.jpg',
    destinationId: 'lofoten',
    orientation: 'landscape',
  },
];

export const STUDIO_OFFICES = [
  {
    city: 'Zurich',
    address: 'Talstrasse 82, 8001 Zurich, Switzerland',
    hours: 'Mon – Fri · 09:00 – 18:00 CET',
  },
  {
    city: 'Kyoto',
    address: 'Nakagyo-ku, Kyoto 604-8006, Japan',
    hours: 'Mon – Fri · 10:00 – 18:00 JST',
  },
  {
    city: 'Lisbon',
    address: 'Rua Dom Pedro V 56, 1250-094 Lisbon, Portugal',
    hours: 'Mon – Fri · 09:30 – 18:00 WET',
  },
];
