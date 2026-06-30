import { Product, ManufacturingCapability, Certification, BlogPost, CareerPosition, FaqItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'sty-001',
    name: 'Sartorial Double-Breasted Wool Blazer',
    category: 'luxury-fashion',
    price: 185.00,
    description: 'An exquisitely structured double-breasted blazer featuring hand-finished peak lapels, genuine horn buttons, and a refined half-canvas construction. Tailored using premium extra-fine Pakistani Merino wool blend for unparalleled drape and year-round breathability.',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Obsidian Black', hex: '#111111' },
      { name: 'Midnight Navy', hex: '#1D2A44' },
      { name: 'Charcoal Melange', hex: '#4A4A4A' }
    ],
    fabric: '70% Extra-Fine Merino Wool, 30% Egyptian Cotton (320 GSM)',
    details: [
      'Peak lapels with hand-stitched silk thread detailing',
      'Double-breasted front with 6-button configuration',
      'Natural horn buttons with laser-engraved branding',
      'Dual rear vents for effortless movement',
      'Premium Bemberg cupro lining with internal passport pocket',
      'Dry clean only'
    ],
    moq: 500,
    leadTime: '45-60 Days',
    isFeatured: true,
    isNewArrival: true,
    rating: 4.9,
    reviews: [
      { author: 'Alistair V.', rating: 5, comment: 'Exceptional tailoring quality. The drape is immaculate, rivaling Savile Row ready-to-wear.', date: '2026-05-12' },
      { author: 'Elena R. (Luxury Retailer)', rating: 5, comment: 'Our customers are ecstatic about this blazer. The stitching consistency and sewing margins are perfectly precise across our bulk import of 800 units.', date: '2026-06-01' }
    ]
  },
  {
    id: 'sty-002',
    name: 'Atelier Silk-Blend Trench Coat',
    category: 'women',
    price: 210.00,
    description: 'A contemporary reimagining of the classic military trench, featuring a relaxed silhouette, dramatic storm flaps, and a structured waist belt. Crafted from an organic silk-cotton gabardine blend that offers high water resistance and a sublime subtle lustre.',
    images: [
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=800',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Classic Sand', hex: '#D2B48C' },
      { name: 'Taupe Dust', hex: '#8B8589' },
      { name: 'Dark Onyx', hex: '#1C1C1C' }
    ],
    fabric: '40% Mulberry Silk, 60% Long-Staple Organic Cotton Gabardine (280 GSM)',
    details: [
      'Eco-friendly water-repellent biological finish',
      'Double-breasted closure with hand-wrapped buttons',
      'Detachable throat latch and adjustable cuff straps',
      'Deep inverted pleat at the rear for flow and expansion',
      'Hand-bound inner seams with custom logo piping',
      'Manufactured in our Gold-status ethical facility'
    ],
    moq: 300,
    leadTime: '50 Days',
    isFeatured: true,
    isBestSeller: true,
    rating: 4.8,
    reviews: [
      { author: 'Chloé M.', rating: 5, comment: 'The water repellency is incredible and the silk blend gives it an elegant sheen that catches the light beautifully.', date: '2026-04-20' }
    ]
  },
  {
    id: 'sty-003',
    name: 'Minimalist Interlock Knit Sweatpants',
    category: 'sportswear',
    price: 45.00,
    description: 'Ultra-luxurious heavyweight sweatpants crafted from double-knit organic cotton interlock. Engineered for maximum recovery, featuring an internal drawcord, blind-hem zipped pockets, and subtle pintuck seam details down the legs.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Alabaster White', hex: '#F4F2EE' },
      { name: 'Sage Green', hex: '#778173' },
      { name: 'Midnight Charcoal', hex: '#2B2B2A' }
    ],
    fabric: '95% Certified Organic GOTS Cotton, 5% ROICA V550 Eco-Elastane (420 GSM)',
    details: [
      'Compact loopback fleece interior for cloud-like comfort',
      'Heavyweight 420 GSM structured interlock knit',
      'Custom dyed using zero-discharge chemical pigments',
      'Japanese YKK hidden Excella zipper hardware',
      'Pre-shrunk using biological mechanical washing processes'
    ],
    moq: 1000,
    leadTime: '30-40 Days',
    isTrending: true,
    rating: 4.7,
    reviews: [
      { author: 'Kai S.', rating: 4, comment: 'Outstanding comfort and weight. The pintuck keeps them looking sharp instead of sloppy.', date: '2026-05-18' }
    ]
  },
  {
    id: 'sty-004',
    name: 'Heavyweight Loopback Streetwear Hoodie',
    category: 'streetwear',
    price: 58.00,
    description: 'The definitive streetwear hoodie, designed with an oversized boxy silhouette, dropped shoulders, and a double-lined hood without drawcords. Engineered from extreme-density loopback cotton to maintain its architectural form.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Raw Olive', hex: '#556B2F' },
      { name: 'Concrete Grey', hex: '#8F8F8F' },
      { name: 'Core Black', hex: '#000000' }
    ],
    fabric: '100% Cotton French Terry Coarse Loop (500 GSM)',
    details: [
      'Heavyweight 500 GSM custom-woven loopback cotton',
      'Seamless side-panels with ribbed side-gussets',
      'Kangaroo pocket reinforced with twin-needle coverstitching',
      'Double-layer hood with crossover collar structure',
      'Thick 2x2 rib cuffs and waistband with elastane recovery'
    ],
    moq: 1000,
    leadTime: '35 Days',
    isTrending: true,
    isNewArrival: true,
    rating: 5.0,
    reviews: [
      { author: 'Marcus T. (Brand Director)', rating: 5, comment: 'Finding a manufacturer that can supply true 500 GSM luxury French Terry without stiffness was hard until we partnered with Stylimior. Absolutely flawless quality.', date: '2026-06-15' }
    ]
  },
  {
    id: 'sty-005',
    name: 'Premium Japanese Selvedge Denim Jacket',
    category: 'denim',
    price: 95.00,
    description: 'A classic workwear staple handcrafted with immaculate attention to detail. Built from premium ring-spun raw selvedge denim, featuring traditional red-line ID, copper-plated rivets, and a tailored classic fit.',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800',
      'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Indigo Raw', hex: '#1B2430' },
      { name: 'Vintage Acid Wash', hex: '#4B5966' }
    ],
    fabric: '100% Long-Staple Cotton Selvedge Denim, Indigo Dyed (14.5 oz)',
    details: [
      'Authentic red-line selvedge detail on front inner placket',
      'Custom antique brass shank buttons with logo stamping',
      'Reinforced chest flap pockets with concealed rivet buttons',
      'Adjustable button waist tabs and button cuffs',
      'Woven on shuttle looms for natural slub texture and heritage fade potential'
    ],
    moq: 500,
    leadTime: '45 Days',
    isBestSeller: true,
    rating: 4.9,
    reviews: [
      { author: 'Yoshi H.', rating: 5, comment: 'Phenomenal slub texture. The red-line selvedge execution inside is beautifully neat.', date: '2026-03-30' }
    ]
  },
  {
    id: 'sty-006',
    name: 'Technical Seamless Aerodynamic Leggings',
    category: 'sportswear',
    price: 32.00,
    description: 'State-of-the-art seamless activewear designed with zone-mapping compression, ventilation panels, and a high-rise supportive waistband. Engineered with high-wicking recycled fibers for peak performance and absolute flexibility.',
    images: [
      'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800',
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Arctic Teal', hex: '#005C53' },
      { name: 'Grape Carbon', hex: '#2E1A47' },
      { name: 'Minimalist Black', hex: '#111111' }
    ],
    fabric: '84% ECONYL® Recycled Nylon, 16% Lycra® Sport Elastane (240 GSM)',
    details: [
      'Seamless multi-knit construction prevents chafing',
      'Engineered muscle mapping and lumbar compression structure',
      'Hydrophobic fast-drying molecular coating',
      'Hidden key/card pocket built into rear waistband',
      'OEKO-TEX Class 1 certification'
    ],
    moq: 1500,
    leadTime: '40 Days',
    isFeatured: false,
    rating: 4.6,
    reviews: []
  },
  {
    id: 'sty-007',
    name: 'Bespoke Egyptian Cotton Dress Shirt',
    category: 'luxury-fashion',
    price: 65.00,
    description: 'An immaculate formal dress shirt tailored from Giza-92 Egyptian cotton. Features a semi-spread English collar, elegant double mitered cuffs, and genuine Australian mother-of-pearl buttons. Crafted with a dense 18 stitches per inch for museum-level sewing quality.',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800',
      'https://images.unsplash.com/photo-1620012253295-c05518e99309?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Optical White', hex: '#FFFFFF' },
      { name: 'Sky Blue Herringbone', hex: '#D2E2F2' },
      { name: 'Champagne Ivory', hex: '#FDF6E2' }
    ],
    fabric: '100% Giza-92 Premium Egyptian Cotton (120s Two-Ply)',
    details: [
      'Sewn at 18-20 stitches per inch for maximum structural resilience',
      'Genuine Australian mother-of-pearl buttons, hand-shanked',
      'Removable brass collar stays included',
      'Split-yoke back construction for anatomical flexibility over shoulders',
      'Single-needle side seams with beautiful clean gusset inserts'
    ],
    moq: 600,
    leadTime: '30 Days',
    isFeatured: true,
    isNewArrival: true,
    rating: 4.9,
    reviews: [
      { author: 'Viktor K.', rating: 5, comment: 'Splendid material! Giza cotton feels absolutely buttery and doesn\'t wrinkle like cheap poplins.', date: '2026-06-11' }
    ]
  },
  {
    id: 'sty-008',
    name: 'Fine Gauge Silk-Cashmere Polo Shirt',
    category: 'knitwear',
    price: 89.00,
    description: 'The epitome of smart-casual refinement. Fully-fashioned knitted long-sleeve polo utilizing an extremely premium blend of pure mulberry silk and Mongolian cashmere. Offers a lightweight feel with unparalleled thermal insulation and softness.',
    images: [
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Camel Melange', hex: '#C19A6B' },
      { name: 'Hunter Green', hex: '#355E3B' },
      { name: 'French Navy', hex: '#002F6C' }
    ],
    fabric: '55% Fine Mulberry Silk, 45% Organic Mongolian Cashmere (18-Gauge)',
    details: [
      '18-gauge fully-fashioned linked knit layout',
      'Elegant three-button placket with clean rib knit collar',
      'Ribbed cuffs and hem with elastane core retention',
      'Hand-linked shoulder, sleeve, and collar seams',
      'Extremely soft touch with low piling chemical finish'
    ],
    moq: 400,
    leadTime: '55 Days',
    isBestSeller: true,
    rating: 5.0,
    reviews: [
      { author: 'Julien G.', rating: 5, comment: 'The material feel is magnificent. It flows over the body perfectly and retains its shape beautifully after cleaning.', date: '2026-05-02' }
    ]
  }
];

export const CAPABILITIES: ManufacturingCapability[] = [
  {
    id: 'cap-01',
    title: 'Advanced Design & Pattern Development (CAD/CAM)',
    description: 'Combining artisanal knowledge with advanced technology. We use Gerber Accumark and CLO 3D to construct highly optimized cutting nests and hyper-realistic three-dimensional mockups, reducing sampling fabric waste by up to 85%.',
    image: 'https://images.unsplash.com/photo-1524295981966-c447e5a61081?q=80&w=800',
    details: [
      'Digital 3D virtual sampling (CLO 3D & Lectra Modaris)',
      'Automated grading algorithms with surgical geometric accuracy',
      'Interactive online client reviews on realistic avatars',
      'Optimized pattern-nest markers minimizing raw fabric consumption'
    ]
  },
  {
    id: 'cap-02',
    title: 'Precision Automated Cutting & Nesting',
    description: 'Our automated cutting floor runs German Gerber and Bullmer spreading/cutting machines. Operates continuously with micro-blade vibrating knives, achieving an accuracy of 0.1mm on complex woven, knitted, and performance fabrics.',
    image: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=800',
    details: [
      'Fully automated tension-free spreading rows',
      'Digital fabric scanning detecting woven distortions in real-time',
      'Micro-blade cooling mechanisms preventing synthetic seam fusing',
      '12,000 meters daily cutting processing capacity'
    ]
  },
  {
    id: 'cap-03',
    title: 'High-Speed Intelligent Assembly & Sewing lines',
    description: 'Housing over 1,500 advanced Juki, Brother, and Pegasus intelligent sewing systems. Featuring cloud-synced computerized monitoring that optimizes production flow and alerts technicians to stitch tension variances immediately.',
    image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=800',
    details: [
      'Advanced computer-controlled electronic lockstitchers',
      'Real-time automated thread-break and stitch density analysis',
      'Highly ergonomic modular cells for quick style changeover',
      'Specialized heavy-gauge sewing machines for thick selvedge denim and coats'
    ]
  },
  {
    id: 'cap-04',
    title: 'Waterless Sustainable Washing & Finishing',
    description: 'Pioneering eco-friendly textile washing in Pakistan. We deploy Spanish Jeanologia e-Flow, laser, and ozone systems, creating gorgeous vintage fades, distressed textures, and soft finishes using 95% less water and zero harmful chemicals.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800',
    details: [
      'Jeanologia Laser-Pro engraving replacing manual scraping and stone-washing',
      'Ozone chemical-free bleaching cycles reducing carbon footprints',
      'E-Flow nanobubble technology delivering softeners with near-zero waste discharge',
      'Highly advanced closed-loop industrial water filtration plant (MBR)'
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-01',
    name: 'GOTS',
    fullName: 'Global Organic Textile Standard',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=300',
    description: 'The world\'s leading processing standard for textiles made from organic fibers. Defines high-level environmental and social criteria along the entire organic textiles supply chain.'
  },
  {
    id: 'cert-02',
    name: 'OEKO-TEX',
    fullName: 'STANDARD 100 by OEKO-TEX®',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=300',
    description: 'One of the world\'s best-known labels for textiles tested for harmful substances. It stands for customer confidence and high product safety.'
  },
  {
    id: 'cert-03',
    name: 'BSCI',
    fullName: 'Business Social Compliance Initiative',
    image: 'https://images.unsplash.com/photo-1521791136368-1a46827d591a?q=80&w=300',
    description: 'A leading supply chain management system that supports companies to drive social compliance and improvements within the factories in their global supply chains.'
  },
  {
    id: 'cert-04',
    name: 'WRAP',
    fullName: 'Worldwide Responsible Accredited Production',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=300',
    description: 'The world\'s largest factory-based certification program for the apparel, footwear, and sewn products sectors, dedicated to lawful, humane, and ethical manufacturing.'
  },
  {
    id: 'cert-05',
    name: 'ISO 9001:2015',
    fullName: 'Quality Management Systems',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=300',
    description: 'Defines criteria for a quality management system ensuring consistent high manufacturing quality, process enhancements, and strict alignment with global retail benchmarks.'
  },
  {
    id: 'cert-06',
    name: 'BCI',
    fullName: 'Better Cotton Initiative',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c3a1?q=80&w=300',
    description: 'The largest cotton sustainability program in the world, focused on improving cotton farming practices, reducing chemical fertilizers, and enhancing soil health.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-01',
    title: 'The Smart Textile Revolution: Embedding IoT in Performance Knitwear',
    category: 'Textile Technology',
    date: 'June 18, 2026',
    excerpt: 'Explore how modern activewear integrates bio-sensor threads and shape-retaining composites to create the clothing of tomorrow.',
    content: `The intersection of electronics and apparel is transitioning rapidly from high-end research laboratories directly to industrial assembly lines. At Stylimior, our research and development department is currently partnering with leading athletic brands to trial composite yarn blends that possess electrical conductivity while retaining 100% of standard apparel soft touch, washing durability, and elasticity.

These smart threads utilize a highly unique silver-infused micro-coating wrapped around recycled polyester fibers. When knitted on our high-density seamless machines, they can measure biological telemetry such as heart-rate variability, skin moisture levels, and respiratory rhythm without any heavy external chest bands or rigid sensors.

### Key Technical Challenges Overcome

1. **Washing Cycle Longevity**: Standard biosensor threads decay after only 10-15 domestic washings. By encapsulating our raw metallic cores inside a biodegradable hydrophobic polyurethane casing, we have achieved zero conductivity deterioration even after 80 intensive industrial hot washing loops.
2. **Elastane Balance**: Traditional conductive yarns have high rigidity, limiting active athletic movement. Our proprietary double-knit floating structure wraps the metallic path loosely around a highly flexible DuPont Lyria strand, allowing seamless stretch up to 250% before trace interruption.

As global sportswear continues its rapid evolution towards biometric tracking, we are fully prepared to support our private-label partners with standard, factory-ready OEM solutions.`,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800',
    readTime: '6 Min Read'
  },
  {
    id: 'blog-02',
    title: 'Zero-Discharge Wet Processing: Restoring Waterways in Pakistan',
    category: 'Manufacturing Insights',
    date: 'May 24, 2026',
    excerpt: 'A detailed look at Stylimior\'s million-dollar MBR water recycling plant and how chemical-free dyeing is setting new benchmarks.',
    content: `Textile wet processing and indigo garment dyeing are historically heavy consumers of fresh groundwater, generating highly alkaline effluent if left untreated. Recognizing our responsibility as one of Pakistan's premier garment exporters, Stylimior undertook a major environmental upgrade in our Lahore industrial complex: the complete installation of a multi-stage Membrane Bioreactor (MBR) and Reverse Osmosis (RO) closed-loop water treatment facility.

This system processes over 1,500,000 liters of toxic chemical dye effluent daily, returning 98.2% of it directly to our industrial dyeing vats as highly purified, mineral-balanced soft water.

### The Science Behind Our Closed-Loop Wet Processing

* **Phase 1: Electro-Coagulation**: Neutralizes heavy indigo dyes and binds suspended cotton micro-fibers into dense flocculants.
* **Phase 2: Biological Digestion (MBR)**: Custom aerobic bacteria consume organic starches, softening agents, and binding resins.
* **Phase 3: High-Pressure Reverse Osmosis**: Nanofilter membranes strip out dissolved salts and trace metals, leaving water that actually exceeds local domestic purity regulations.

By cycling our process water indefinitely, we have successfully slashed our fresh groundwater consumption by a staggering 92 million gallons annually. Furthermore, the extracted biological sludges are dried, compacted, and converted into solid eco-fuel blocks for our factory steam boilers, achieving absolute zero landfill waste from our wet operations.`,
    image: 'https://images.unsplash.com/photo-1505144182855-758c1f9099db?q=80&w=800',
    readTime: '8 Min Read'
  },
  {
    id: 'blog-03',
    title: 'Designing with 3D Mockups: Slicing Global Lead Times in Half',
    category: 'Fashion Trends',
    date: 'April 05, 2026',
    excerpt: 'How CLO 3D virtual pattern modeling is saving millions in fabric waste and allowing lightning-fast style validations.',
    content: `Historically, the apparel sampling phase was a major bottleneck in global fashion supply chains. A physical designer in Paris would send mock files to Lahore, our factory would sew a prototype, ship it via air freight, wait 7 days for review, and repeat the cycle 3-4 times before final purchase orders were signed.

At Stylimior, we have completely transformed this inefficient legacy sequence. Our design hub features dedicated 3D CAD stations running Lectra and CLO 3D. 

### Slicing the Sampling Timeline from 35 Days to 48 Hours

Our technicians build hyper-accurate virtual sewing models incorporating exact structural properties of our woven and knitted stocks—such as fabric weight, weave density, elastane recovery, and warp/weft grain lines. When modeled on parametric digital avatars, we can visualize stress points, fabric buckling, and realistic folds with 99% fidelity to physical garment tests.

Clients can instantly review seam alterations, adjust pocket placements, swap dye colorways, and run virtual draping tests across multiple body sizes during live online conferences. Once approved, the software exports production-ready nested markers directly to our automated Gerber fabric cutters, completely skipping the physical pre-production iteration cycles.`,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800',
    readTime: '5 Min Read'
  }
];

export const CAREER_POSITIONS: CareerPosition[] = [
  {
    id: 'car-01',
    title: 'Director of Sustainable Fashion & CAD Development',
    department: 'Design & Engineering Development',
    location: 'Lahore Head Office, Pakistan',
    type: 'Full-time',
    experience: '8+ Years',
    description: 'We are seeking an visionary leader to oversee our CAD modeling and virtual design division. You will manage our CLO 3D modeling engineers and head the materials engineering team to incorporate recycled, high-performance fibers into our international OEM collections.',
    requirements: [
      'Master\'s degree in Textile Design, Apparel Engineering, or equivalent experience',
      'Advanced proficiency in CLO 3D, Gerber Accumark, and Lectra Modaris software suites',
      'Proven experience leading cross-functional design teams collaborating with European/US luxury brands',
      'Deep knowledge of global sustainability metrics (GOTS, HIGG index, OEKO-TEX, Cradle to Cradle)'
    ]
  },
  {
    id: 'car-02',
    title: 'Senior Quality Assurance & Compliance Auditor',
    department: 'Quality & Process Controls',
    location: 'Sialkot Division, Pakistan',
    type: 'Full-time',
    experience: '5+ Years',
    description: 'We are expanding our factory inspection auditing team. You will lead our in-line and final AQL (Acceptance Quality Limit) inspections, conduct social compliance audits, oversee needle-detection routines, and coordinate with external ISO, BSCI, and GOTS inspectors.',
    requirements: [
      'Bachelor\'s degree in Industrial Engineering, Quality Systems Management, or related field',
      'Certified ISO 9001 Lead Auditor status highly preferred',
      'In-depth knowledge of statistical sampling plans and standard AQL 1.5/2.5 inspection charts',
      'Experience in social audit standards (WRAP, BSCI, SEDEX Smeta pillars)'
    ]
  },
  {
    id: 'car-03',
    title: 'Apparel Product Development Intern',
    department: 'Merchandising & Private Label Sales',
    location: 'Lahore HQ, Pakistan (Onsite)',
    type: 'Internship',
    experience: 'Fresh Graduate / Final Year Student',
    description: 'A stellar entry-level opportunity for aspiring fashion managers. Work alongside our senior client merchandisers coordinating foreign buyer accounts, managing material bills, tracking sampling schedules, and drafting technical spec packs.',
    requirements: [
      'Undergraduate student or fresh graduate in Textile Merchandising, Business Administration, or Fashion Marketing',
      'Exceptional written and spoken English communication skills',
      'Highly organized with intermediate proficiency in MS Excel and Google Workspace',
      'A passion for luxury garment craftsmanship and sustainable trade operations'
    ]
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    question: 'What is Stylimior\'s Minimum Order Quantity (MOQ)?',
    answer: 'Our standard Minimum Order Quantity (MOQ) depends on the product category. For basic knitted apparel (T-shirts, hoodies, activewear), the standard MOQ is 1,000 units per style (which can be distributed across 2-3 colors and multiple sizes). For luxury tailored outerwear (blazers, trench coats) and complex selvedge denim, our MOQ starts at 300 to 500 units. We offer lower, flexible sampling quantities for established long-term retail brands and validated startups.',
    category: 'MOQ & Orders'
  },
  {
    id: 'faq-02',
    question: 'How long are standard production and global shipping lead times?',
    answer: 'Our standard production lead time is 35 to 45 days after tech-pack approvals, material sourcing, and lab-dip confirmations. Sourcing highly custom or specialized fabrics may extend the lead time to 60 days. Standard shipping by sea from Karachi Port to European or North American ports takes approximately 25 to 35 days, while air freight is expedited in 5 to 7 days.',
    category: 'Shipping & Logistics'
  },
  {
    id: 'faq-03',
    question: 'Do you offer comprehensive OEM and ODM manufacturing solutions?',
    answer: 'Absolutely. Stylimior is a fully integrated OEM (Original Equipment Manufacturer) and ODM (Original Design Manufacturer). This means you can provide us with complete tech-packs and precise material standards (OEM), or collaborate with our in-house designers to customize styles from our ready-to-wear private label catalogs (ODM), complete with your custom brand labeling, packaging, and custom trims.',
    category: 'Manufacturing'
  },
  {
    id: 'faq-04',
    question: 'How does Stylimior enforce quality assurance (QA) and regulatory compliance?',
    answer: 'We operate under a rigorous four-stage quality assurance layout: incoming fabric inspection (4-point system), in-line sewing checks, final pre-packing inspections (conforming strictly to AQL 1.5 standards), and mandatory metal-detection sweeps using Japanese Hashima needle detectors. Our facilities are fully audited and certified under GOTS, OEKO-TEX, BSCI, WRAP, and ISO 9001, guaranteeing ethical working standards, chemical safety, and premium physical quality.',
    category: 'Quality & Customization'
  },
  {
    id: 'faq-05',
    question: 'Can we request customized samples before committing to a bulk production contract?',
    answer: 'Yes. We encourage all clients to request customized pre-production samples. Once a draft spec sheet and fabric type are agreed upon, our sample department will stitch physical sample units for your sizing and feel approval. Sizing samples are typically completed within 7 to 10 days and dispatched via premium air courier.',
    category: 'Quality & Customization'
  }
];

export const INDUSTRIES = [
  { title: 'Global Fashion Labels', description: 'Powering retail lines from premium streetwear to high-end European fashion week designer brands.', count: '45+ Brands' },
  { title: 'International Retail Chains', description: 'Delivering continuous high-volume apparel supply with fully synchronized logistics and custom distribution packaging.', count: '12 Chains' },
  { title: 'Elite Sports & Activewear Brands', description: 'Employing advanced seam welding, high-wicking fabrics, and compression zone knitting.', count: '18 Brands' },
  { title: 'Startups & Emerging Boutiques', description: 'Supporting visionary designers with digital CLO 3D pattern development and flexible scale-up production volumes.', count: '60+ Startups' },
  { title: 'Corporate & Hospitality', description: 'Supplying highly durable, tailored executive blazers, fine shirts, and workwear uniforms with specialized finishes.', count: '30+ Corporates' }
];

export const STATISTICS = [
  { value: '1,500+', label: 'Advanced Sewers' },
  { value: '15,000+', label: 'Daily Apparel Yield' },
  { value: '35+', label: 'Export Countries' },
  { value: '98.2%', label: 'Water Recycled (MBR)' },
  { value: 'AQL 1.5', label: 'Quality Standard' }
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Consultation & 3D Drafting', description: 'Reviewing tech-packs or generating interactive 3D sewing renders in CLO 3D within 48 hours.' },
  { step: '02', title: 'Ethical Material Sourcing', description: 'Procuring certified GOTS organic cotton, GRS recycled fibers, and premium extra-fine Merino wool stocks.' },
  { step: '03', title: 'Automated Micro-Cutting', description: 'Laser-guided fabric spreading and knife cutting ensuring absolute 0.1mm alignment consistency.' },
  { step: '04', title: 'Expert Modular Assembly', description: 'Sewing by veteran artisans utilizing smart tension-adjusting machines for uniform stitch execution.' },
  { step: '05', title: 'Eco-Washing & Finishing', description: 'Deploying laser scraping and ozone nanobubble washes to consume 95% less water and zero chlorine.' },
  { step: '06', title: 'AQL 1.5 Inspection & Packing', description: 'Multi-point visual checks, physical stress tests, needle-detection sweeps, and global cargo prep.' }
];

export const GLOBAL_EXPORT_DATA = [
  { region: 'European Union', ports: 'Rotterdam, Hamburg, Felixstowe', marketShare: '42%', standards: 'GOTS, OEKO-TEX, BSCI' },
  { region: 'North America', ports: 'New York, Los Angeles, Toronto', marketShare: '35%', standards: 'WRAP, CPSIA, Sedex' },
  { region: 'Asia-Pacific', ports: 'Tokyo, Sydney, Shanghai', marketShare: '13%', standards: 'ISO 9001, GOTS' },
  { region: 'Middle East', ports: 'Jebel Ali, Jeddah, Doha', marketShare: '10%', standards: 'Oeko-Tex, BSCI' }
];
