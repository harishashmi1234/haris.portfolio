// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file, not the pages.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Haris Hashmi',
  role: 'Creative solutions in design & video',
  email: 'harishashmi1181@gmail.com',   // enquiries open an email to this address
  phone: '+91 82081 57567', tel: '+918208157567', whatsapp: 'https://wa.me/918208157567',
  photo: 'images/haris.jpg',
  behance: 'https://www.behance.net/harishashmi99',
  linkedin: '',
  instagram: '',
  location: '',
};

// Services. Each one is also a star in the 3D studio on the home page, in this order.
// Written as: the problem a client walks in with → the creative solution.
export const SERVICES = [
  {
    id: 'social', title: 'Social Media & Campaigns', shape: 'octa',
    short: 'One campaign idea, carried from social to print to hoardings.',
    problem: 'Your posts look random, and your launches don’t feel connected from one channel to the next.',
    body: 'I find one idea worth repeating and build the whole campaign on it: pre-teaser, teaser and launch, then social posts, print ads and OOH all speaking the same language. You get a launch people follow from the first post to the last hoarding.',
    deliver: ['Campaign concepts & key visuals', 'Pre-teaser → teaser → launch', 'Social media posts', 'Print ads', 'OOH & hoardings'],
    for: 'Real estate launches, retail and brands that post every week.',
    keys: ['social', 'instagram', 'campaign', 'content', 'post', 'ads', 'launch', 'ooh', 'hoarding', 'billboard', 'print', 'teaser', 'real estate'],
  },
  {
    id: 'video', title: 'Video & Motion', shape: 'torus',
    short: 'Edits and motion graphics that hold attention and tell the story fast.',
    problem: 'You have footage or an idea, but it doesn’t hold attention for more than two seconds.',
    body: 'I edit for pace and clarity: a strong hook, one clear message, and an ending that tells people what to do next. Motion graphics, animated logos and captions keep the brand consistent across reels, ads and presentations.',
    deliver: ['Video editing', 'Reels & shorts', 'Ad films & launch videos', 'Motion graphics', 'Animated logos & captions'],
    for: 'Brands, creators and agencies that live on video.',
    keys: ['video', 'edit', 'film', 'motion', 'animat', 'reel', 'youtube', 'short', 'commercial', 'explainer'],
  },
  {
    id: 'logos', title: 'Logos & Branding', shape: 'ico',
    short: 'Logos and complete identity systems, from positioning to brand book.',
    problem: 'People can’t tell you apart, or your look changes every time someone new makes something.',
    body: 'I start with what the brand stands for, then design a mark with a story behind it and build the whole system around it: construction, colour, type, patterns and rules. Everything ends up in a brand book your team and vendors can follow, from visiting cards to uniforms.',
    deliver: ['Brand positioning', 'Logo design & construction', 'Brand guidelines / brand book', 'Stationery & merchandise', 'Brand visuals'],
    for: 'New brands, rebrands, real estate and lifestyle businesses.',
    keys: ['logo', 'identity', 'brand', 'rebrand', 'guideline', 'book', 'stationer', 'visual', 'position', 'name', 'branding'],
  },
  {
    id: 'corporate', title: 'Corporate Branding', shape: 'rings',
    short: 'Brand experiences inside companies: spaces, mascots and culture people feel part of.',
    problem: 'Your brand looks great outside, but inside the office it’s blank walls and posters nobody notices.',
    body: 'I bring the brand into the workplace. Office and cafeteria murals rooted in local culture, mascot characters for every team, interactive walls and internal campaigns. All of it designed for the real space, with measurements, materials and installation planned in.',
    deliver: ['Office & cafeteria design', 'Wall murals & large-format graphics', 'Mascot & character systems', 'Interactive installations', 'Internal campaigns'],
    for: 'Companies building culture, HR and admin teams, growing offices.',
    keys: ['corporate', 'internal', 'office', 'wall', 'mural', 'cafeteria', 'mascot', 'character', 'culture', 'employee', 'space', 'hr'],
  },
  {
    id: 'web', title: 'Websites & Dashboards', shape: 'box',
    short: 'Websites and dashboards that look on brand and are easy to use.',
    problem: 'Your site doesn’t match your brand, or your product’s screens confuse the people using them.',
    body: 'I design interfaces with the brand in mind and the user in charge: clear layouts, readable data and obvious next steps. Websites and landing pages that convert, and dashboards that make complex numbers easy to read, handed over as clean files ready for developers.',
    deliver: ['Website & landing page design', 'Dashboard & app UI', 'UX flows & wireframes', 'Design systems', 'Developer-ready Figma files'],
    for: 'Startups, SaaS products and brands refreshing their site.',
    keys: ['web', 'site', 'landing', 'dashboard', 'ui', 'ux', 'app', 'figma', 'interface', 'saas'],
  },
];

// Who I work with. Shown on the Services, About and Case studies pages and in the 3D studio.
export const PARTNERS = [
  {
    id: 'agencies', title: 'For agencies', head: 'An extra pair of hands, in your style',
    lead: 'When the pitch is due and the team is stretched, I slot in like part of it: your process, your client relationship, and your name on the work if you need it.',
    points: [
      ['Pitch & campaign support', 'Key visuals, campaign ideas and rollouts across social, print and OOH.'],
      ['Overflow capacity', 'Take on more briefs without a new hire.'],
      ['White-label delivery', 'I work behind the scenes; your agency presents the work.'],
      ['Design and video together', 'One person for the layouts, the edit and the motion.'],
    ],
  },
  {
    id: 'brands', title: 'For corporate & brand teams', head: 'A creative partner inside your company',
    lead: 'Marketing, HR and admin teams bring me in when something has to look on brand and get done properly, from an office wall to a launch film.',
    points: [
      ['Workplace & internal branding', 'Office and cafeteria walls, mascots, interactive installations.'],
      ['Internal campaigns & events', 'Creatives that employees actually notice.'],
      ['Brand consistency', 'Brand books and templates every team and vendor can follow.'],
      ['Launches & content', 'Campaigns, social posts, presentations and videos.'],
    ],
  },
];

export const WAYS = [
  { title: 'A single project', body: 'One brief, a clear scope and an agreed delivery date.' },
  { title: 'Ongoing support', body: 'A steady flow of work each month, for teams that always have something in the pipeline.' },
  { title: 'Pitch or launch sprint', body: 'Short, focused help when a deadline needs extra hands fast.' },
];

// Projects. Images live in /public/work/<folder>/<id>.webp (and a smaller <id>-s.webp), cut from the original decks
// (crop boxes in _ref/crops). caseStudy: true also lists a project on the Case studies page.
// A chapter has a title, text, and either rows (rows of image ids shown side by side) or blocks:
//   { rows }, { quote, by }, { palette: [{ name, hex, rgb?, cmyk? }] }, { fonts: [{ role, name, note?, css?, sample? }] },
//   { facts: [[label, value]] }, { steps: [[title, text]] }, { cards: [[title, text, imageId?]] }
export const PROJECTS = [
  // ── Social media & campaigns ──
  // VEX IQ Level Up: event branding + films, laid out by src/vexcase.js (story: 'vex'). Facts from the
  // working files: certificates (Gurugram, 31/10/2026, host school), announcement films (South 21 Nov,
  // Harrow; West 5 Dec, Wellington College Pune), the envelope briefs and the host trophy in the photos.
  {
    id: 'vex-level-up', folder: 'vex', one: true, service: 'social', caseStudy: true, cover: 'mv', hero: 'mv', story: 'vex',
    title: 'VEX IQ Level Up: event branding & films', client: 'Get Set Learn · VEX IQ Robotics Competition', type: 'Master visual · Event branding · Print & digital collateral · Films',
    summary: 'The look of the 2026–27 VEX IQ Robotics Competition India Regionals: one master visual carried onto every surface of three events, and six films to announce and replay them.',
    challenge: 'Three regional events in three cities, each needing everything from envelopes, badges and ID cards to standees, a stage and a podium, plus films before and after. All of it had to feel like one season.',
    idea: 'The season is called Level Up, so the whole look points one way: up. Orange chevrons climb out of a blue circuit-board world, podium steps rise toward them, and every collateral is built from those parts.',
    result: 'One master visual and kit, carried across 18 types of collateral and six films, and used on the floor at the North, South and West regionals.',
    short: { challenge: 'Three regionals, three cities, one season to make feel whole.', result: 'One master visual, 18 kinds of collateral and six films, used at all three events.' },
    deliver: ['Concept & master visual', 'Logo lockups & kit', 'Event collateral', 'Awards & certificates', 'Web banners', 'Announcement films & showreels'],
    chapters: [],
    vex: {
      kicker: 'VEX IQ Robotics Competition · India Regionals 2026–27',
      role: 'Event identity, 18 types of collateral and 6 films for three national robotics events.',
      lead: 'Get Set Learn runs the VEX IQ Regionals in India as official event partner. I set the master visual for the 2026–27 season, built the kit, designed everything a team touched on the day, and edited the films before and after each event.',
      cities: [['North', 'Gurugram', '31 Oct 2026', 'Heritage International Xperiential School'], ['South', 'Bengaluru', '21 Nov 2026', 'Harrow International School'], ['West', 'Pune', '5 Dec 2026', 'Wellington College International']],
      numbers: [['3', 'cities, one look'], ['1', 'master visual'], ['18', 'collateral types'], ['6', 'films edited']],
      brief: [['Client', 'Get Set Learn, official event partner in India for the VEX IQ Robotics Competition'], ['The ask', 'Make three regionals in three cities feel like one season, from the gate to the stage to the feed.'], ['My role', 'Concept, master visual, logo lockups, every print and digital collateral, print-ready files, and film editing'], ['Window', 'October to December 2026']],
      breakdown: {
        title: 'The master visual, taken apart.',
        text: 'One key visual, built from a small library of parts. Every collateral reuses the same pieces, so a badge, a sign and a 14-foot backdrop all read as the same season.',
        layers: [['Night-navy field', 'The base: one flat night-navy that sits behind everything.'], ['Circuit traces', 'Lines and nodes from a circuit board frame the edges.'], ['Angled blocks and dot grids', 'Teal and royal-blue panels and dot columns frame the sides.'], ['Podium steps', 'Steps and floor stripes climb toward the centre.'], ['Orange chevrons', 'The only warm colour, stacked to point up: Level Up.'], ['Season lockup', 'VEX IQ Robotics Competition, Level Up, 2026–27 Season, India Regionals.']],
        parts: [['e13', 'Octagon badge'], ['e03', 'Slanted bars'], ['e04', 'Outlined bars'], ['e06', 'Octagon frame'], ['e07', 'Rounded diamond'], ['e09', 'Hazard stripes'], ['e10', 'Outlined stripes'], ['e08', 'Stepped trace'], ['e11', 'Dot grid'], ['e12', 'Dot column'], ['e05', 'Stripe set']],
        note: 'Some shapes, like the octagons, stripes and dot grids, carry over from last season’s kit so the series stays recognisable.',
        palette: [['Night navy', '#012B68', 3], ['Royal blue', '#0340A0', 2], ['Circuit teal', '#08CAC4', 2], ['Signal orange', '#FF8906', 1], ['White', '#FFFFFF', 1]],
      },
      derive: {
        title: 'From the pit to the page.',
        text: 'A line-art library drawn from the real robots and field pieces of the Level Up game: the field, its posts and goals, the controllers and the bots. Each one sits beside the thing it was drawn from, photographed at the West regional in Pune.',
        items: [
          ['field', 'c0577', 'Field', 'The 8 × 6 tile field, drawn in isometric with the scoring lines picked out.'],
          ['platform-stack', 'c0847', 'Stepped platform, L1 to L3', 'The corner platform teams score on, with its level markings.'],
          ['l4-goal', 'c0845', 'Elevated L4 goal', 'The octagonal goal on its post, with the 24-inch height marked.'],
          ['hang-bars', 'c0774', 'Hang bars', 'The yellow posts and bars robots climb.'],
          ['controller', 'c0835', 'Controller', 'The driver’s controller, reduced to a few lines.'],
          ['robot-top', 'c0837', 'Robot, top view', 'A robot from above, simplified into an icon.'],
        ],
        note: '27 elements in all, each in four colourways (brand, white, ink and neon) as SVG and PNG, ready for print, screens and motion.',
      },
      pairs: {
        title: 'Designed, then delivered.',
        text: 'The file on the left, the real thing on the right. Photos from the West regional at Wellington College International, Pune, 5 December 2026.',
        items: [
          ['std', 'p0599', 'Standee', 'The Robot Skills Challenge standee, at the school gate.'],
          ['led', 'p1184', 'Stage backdrop', 'The master visual on the LED wall behind the stage.'],
          ['cert', 'p1003', 'Award certificate', 'One template for seven awards and three cities. Here, the West Robot Skills Champion Award, laid out before the ceremony.'],
          ['medal', 'p1012', 'Medal', 'The season lockup on every medal.'],
          ['plq', 'p1007', 'Judge’s plaque', 'Framed plaques for the judges, on the awards table.'],
          ['tro1', 'p1005', 'Host school trophy', 'Made for each host. This one went to Wellington College International.'],
        ],
      },
      moods: {
        title: 'One look, in dark and light.',
        text: 'The backdrop and the photobooth were each designed in a dark and a light version, and the dark background was also animated as a 10-second loop. Flip the switch to compare the versions. The photos on the right were taken at the event.',
        loop: ['bgd', 'The dark background, animated', 'A 10-second loop: the chevrons climb up the centre while the side panels move. From the South regional files, Bengaluru.'],
        pairs: [['led', 'light', 'Stage backdrop · 14 × 10 ft', 'rlts', 'The light backdrop in the sports hall at the South regional, Harrow International School, Bengaluru.'], ['pbdark', 'pb', 'Photobooth · 14 × 10 ft. The dark version was printed for the South regional, Bengaluru.', 'rpbn', 'Teams in front of the light photobooth at the North regional, Gurugram.']],
      },
      envelope: {
        title: 'Game day, in one envelope.',
        text: 'Each student was handed an envelope with what they needed for the day. Front: “Your game-day essentials. Flip for your level-ups.” Back: “Good luck, teams. Let the bots roll!”, with QR codes for Instagram, the website and LinkedIn.',
        items: [['Badge', '“Certified Pit Crew”'], ['Sticker sheet', 'Coding Genius, STEM Forever, Build. Code. Compete., Level Up, Robotics Club Member'], ['Radium bands', 'In teal and in navy'], ['Food coupons', 'Breakfast and lunch']],
      },
      catalogue: {
        title: 'Everything else the event needed.',
        text: 'Pick a group.',
        tabs: [
          ['At the venue', [['std', 'Standee · North'], ['stds', 'Standee · South'], ['pod', 'Podium'], ['sg1', 'Sign · Entrance'], ['sg2', 'Sign · Judges room'], ['sg3', 'Sign · Parking'], ['sg4', 'Sign · Team zone']]],
          ['Who’s who', [['id1', 'Competition Manager'], ['id2', 'Volunteer'], ['id3', 'Judge'], ['id4', 'Head Referee'], ['id5', 'Judge Advisor'], ['id6', 'Referee']]],
          ['Awards', [['medal', 'Medal'], ['tro1', 'Host school trophy'], ['tro2', 'Host school trophy · variant'], ['plq', 'Judge’s plaque'], ['cert', 'Certificate · seven awards: Excellence, Design, Innovate, Inspire, Judges, Robot Skills Champion, Teamwork Champion']]],
          ['Screens & web', [['w169', 'Website hero · 16:9'], ['w45', 'Website hero · 4:5'], ['w916', 'Website hero · 9:16'], ['wsth', 'City cover · South · 1920 × 700'], ['sig', 'Email signature']]],
        ],
      },
      films: {
        title: 'Announce it. Then replay it.',
        text: 'Six vertical films for the season: an opener, announcements for the South and West regionals, and reels after each event. Same chevrons, colours and type as the print.',
        items: [
          ['wreel', 'West · showreel', 'Cut against a match countdown clock.', '1:02'],
          ['season', 'Season opener', '“2026–27. A new season begins.” The climb from classroom to World Championship.', '1:07'],
          ['north', 'North · post-event reel', 'The Gurugram regional, from the first match to the awards.', '1:03'],
          ['sann', 'South · announcement', '“The North set the pace. Next stop: the South.” 21 November, Harrow International School.', '0:23'],
          ['sreel', 'South · showreel', 'Bengaluru, from the little preparations to the Excellence Award.', '1:00'],
          ['wann', 'West · announcement', 'A map of India traces North, then South, then West. 5 December, Pune.', '0:30'],
        ],
      },
      real: {
        title: 'More from the day.',
        text: 'The West regional, Pune: the kit at the gate, on the tables and on the stage.',
        photos: [['p0602', 'Standee at the entrance'], ['p1054', 'The master visual on the LED stage'], ['p0989', 'Medals, before the ceremony'], ['p0993', 'Certificates laid out for the awards'], ['p1099', 'Design Award'], ['p1013', 'Medals under the stage lights'], ['p1108', 'Innovate Award'], ['p1189', 'On stage, under the master visual'], ['p1173', 'Every team on stage']],
      },
      end: { title: 'Have an event coming up?', text: 'I can take it from one idea to every surface: the master visual, everything that gets printed, the screens and the films. Call, WhatsApp or email me.' },
      alt: {
        mv: 'VEX IQ Level Up India Regionals master visual: blue circuit board, podium steps and orange chevrons',
        lk1: 'Lockup: VEX IQ Robotics Competition Level Up 2026–27 Season India', lk3: 'Lockup: India Regionals', chev: 'The orange chevron element',
        led: 'Dark stage backdrop for the LED wall', light: 'Light printed backdrop', pbdark: 'Dark photobooth', pb: 'Light photobooth with score tags', rlts: 'Light stage backdrop in the sports hall, South regional', rpbn: 'Students at the photobooth, North regional', mkid: 'Judge and Competition Manager ID cards on navy lanyards, mockup', mkenv: 'Envelope front and back, mockup',
        std: 'Standee, North regional', stds: 'Standee, South regional', pod: 'Podium branding', sg1: 'Entrance sign', sg2: 'Judges room sign', sg3: 'Parking sign', sg4: 'Team zone sign',
        id1: 'Competition Manager ID card', id2: 'Volunteer ID card', id3: 'Judge ID card', id4: 'Head Referee ID card', id5: 'Judge Advisor ID card', id6: 'Referee ID card',
        band: 'Teal radium band', bandd: 'Navy radium band', env: 'Envelope front: Your game-day essentials', envb: 'Envelope back with QR codes', badge: 'Certified Pit Crew badge', stk: 'Sticker sheet',
        medal: 'Medal design', tro1: 'Host school trophy', tro2: 'Host school trophy, variant', plq: 'Judge’s plaque', cert: 'Excellence Award certificate',
        w169: 'Website hero 16:9', w45: 'Website hero 4:5', w916: 'Website hero 9:16', wsth: 'South city cover', sig: 'Email signature',
      },
    },
  },
  {
    id: 'eminent-launch', folder: 'ramky', service: 'social', caseStudy: true, cover: '29a', hero: '23a',
    title: 'The Eminent: a launch, built in stages', client: 'Ramky Estates', type: 'Launch campaign · OOH · Print · Social',
    summary: 'Pre-teaser, teaser and launch creatives for The Eminent by Ramky, a premium residential project in Rajendra Nagar, carried across hoardings and print.',
    challenge: 'A premium project has to build curiosity before anyone knows what it is, then turn that curiosity into enquiries on launch day, on hoardings, in print and on social at the same time.',
    idea: 'Reveal the project in stages, all on one positioning: “Distinctly Yours”. Pre-teasers create intrigue, teasers hint at the experience, and the launch delivers the product: 3 & 4 BHK apartments in Rajendra Nagar.',
    result: 'Four visual directions for the campaign, each built as layouts and shown on hoardings, plus a Women’s Day print campaign for Ramky Estates.',
    short: { challenge: 'Build curiosity for a premium project before revealing it.', result: 'Pre-teaser, teaser and launch creatives in four visual directions, across hoardings and print.' },
    deliver: ['Campaign concept & copy', 'Pre-teaser, teaser & launch', 'Hoardings & OOH', 'Print ads', 'Layout options'],
    chapters: [
      { title: 'The positioning: “Distinctly Yours”', text: 'Every creative comes back to one line, written as a manifesto for the buyer: a home where every detail tells your story.', blocks: [
        { quote: 'This isn’t just a home. It’s a reflection of you. It’s The Eminent by Ramky. Distinctly yours.', by: 'From the project manifesto' },
      ] },
      { title: 'Direction 1 · “Your name is the list”', text: 'Pre-teaser: “What defines a life distinctly yours? Your name isn’t on the list. It is the list.” Teasers speak as the home itself: “I am the view!” and “I am the light!” The launch pays it off: “A view so rare, it feels like yours alone.”', rows: [['22a', '23a'], ['24a', '26a'], ['25a', '27a'], ['28a', '29a'], ['30a', '31a']] },
      { title: 'Direction 2 · Objects in black and gold', text: 'Single objects stand in for the lifestyle. Pre-teasers promise time (“A slower morning, a better day”); teasers promise rarity (“Something exceptional rises when you expect nothing less”); the launch switches to light layouts with the towers and the line “Skybound luxury, rooted in perfection”.', rows: [['32a', '34a'], ['33a', '33b'], ['35a', '36a', '36b'], ['37a'], ['38a', '40a'], ['39a', '39b']] },
      { title: 'Direction 3 · The sky', text: 'The same lines set against open sky, with the gold E as the only signature.', rows: [['41a', '42a'], ['43a'], ['44a', '45a']] },
      { title: 'Direction 4 · Life inside', text: 'A lifestyle launch: each visual pairs a moment in the home with a colour panel taken from The Eminent palette.', rows: [['46a', '47a'], ['48a', '49a']] },
      { title: 'Also for Ramky Estates · #RamkyForHer', text: 'A Women’s Day print campaign, “Because she is everything”, announcing an additional 1% discount for women homebuyers and free cancer screening at the project sites on 8–9 March 2025.', rows: [['50a', '51a']] },
    ],
  },
  {
    id: 'raymond', folder: 'raymond', service: 'social', caseStudy: true, cover: '03b', hero: '03b',
    title: 'Raymond Realty: 100 years of perfect measurement', client: 'Raymond Realty', type: 'Social campaign · OOH',
    summary: 'A social campaign that links Raymond’s 100-year tailoring legacy to its homes, plus OOH for Ten X Habitat and The Address by GS.',
    challenge: 'Raymond is a name people trust for suits. Raymond Realty had to carry that trust into homes without the jump from fabric to buildings feeling forced.',
    idea: 'Make thread the bridge. Interiors and cityscapes crafted from thread, under one line: “100 years of perfect measurement, now crafting your home.” Every headline trades inches of fabric for square feet of home.',
    result: 'A thread-crafted social series, an OOH campaign for ready-to-move-in homes at Ten X Habitat, and an OOH and digital campaign inviting Delhi investors to The Address by GS in Bandra East.',
    short: { challenge: 'Carry a tailoring brand’s 100-year trust into real estate.', result: 'A thread-crafted social campaign, plus OOH for two projects.' },
    deliver: ['Campaign concept & copy', 'Social media creatives', 'OOH creatives', 'Digital creatives'],
    chapters: [
      { title: 'Every thread tells a story', text: 'Fashion and architecture, joined by thread: “Every inch a statement, every square foot a legacy.”', rows: [['02a'], ['03a', '03b']] },
      { title: 'Tailored to fit, built to last', text: 'The tailor’s mannequin moves into the home: “Precision in every inch of thread, perfection in every corner.”', rows: [['04a', '05a', '05b']] },
      { title: 'Ten X Habitat · Arrive. Unpack. Relax.', text: 'For urban buyers who want ready-to-move-in homes with zero hassle: a furnished living room dropped straight into the cityscape.', rows: [['07a']] },
      { title: 'The Address by GS · Delhi, answer with exclusivity', text: 'A campaign aimed at investors in Delhi, bridging two cities: Mumbai is calling, and the homes are minutes from BKC.', rows: [['08a'], ['09a', '09b']] },
    ],
  },
  {
    id: 'vaibhavlaxmi', folder: 'vaibhavlaxmi', service: 'social', caseStudy: false, cover: '02a', hero: '02a',
    title: 'Vaibhavlaxmi: Your Majesty, we are here', client: 'Vaibhavlaxmi', type: 'Brand visuals · Social campaign',
    summary: 'A regal visual campaign for Codename Chembur Plus, a project in Chembur, built around one line: “Your Majesty, we are here.”',
    challenge: 'A premium project needed its communication to feel as grand as its homes, and to look the same every time it posted.',
    idea: 'Treat the buyer as royalty. A crown under a spotlight, warm palace light and rooms fit for kings, each with a short regal line.',
    result: 'Brand key visuals, social posts and wide banners with one look and one tone of voice.',
    deliver: ['Campaign concept & copy', 'Key visuals', 'Social media posts', 'Banners'],
    chapters: [
      { title: 'Key visuals', text: '“A masterpiece of prestige, destined for glory.” “Flow with finesse, embrace the rare.” “Silence speaks, refinement listens.”', rows: [['02a'], ['03a', '04a']] },
      { title: 'Social posts', text: '', rows: [['05a', '05b', '05c']] },
      { title: 'Rooms fit for royalty', text: '“Slumber in splendor, wake up in royalty.” “Rule from a seat of elegance.” “A banquet fit for kings.”', rows: [['06a'], ['07a'], ['08a']] },
    ],
  },
  // ── Logos & branding ──
  {
    id: 'ruchira', folder: 'ruchira', one: true, service: 'logos', caseStudy: true, cover: '04a', hero: '04a',
    title: 'Ruchira: rooted in you', client: 'Ruchira Projects', type: 'Positioning · Identity · Brand book',
    summary: 'A complete brand for a real estate developer: the positioning “Rooted in You”, an emblem, guidelines, campaign visuals, uniforms and stationery.',
    challenge: 'Ruchira Projects needed a brand built from the ground up: what it stands for, how it looks, and how it shows up everywhere, from a billboard to an ID card.',
    idea: 'Position the brand around the buyer, not the building: “Rooted in You”. The emblem joins an arched entrance, wavy roots and the letter R, and the campaign shows luxury furniture grown from living roots.',
    result: 'A brand book covering positioning, logo construction and usage, colour, typography, campaign visuals, billboards, uniforms, merchandise and stationery.',
    short: { challenge: 'Build a real estate brand from nothing: what it stands for and how it looks.', result: 'Positioning, emblem, guidelines, campaign and every brand touchpoint, in one brand book.' },
    deliver: ['Brand positioning', 'Emblem & logo', 'Brand guidelines', 'Campaign visuals & OOH', 'Uniforms & merchandise', 'Stationery'],
    chapters: [
      { title: 'Positioned as “Rooted in You”', text: 'The positioning was written as a letter to the buyer, “Dear You”, about the dreamer and the achiever building a legacy for their family. It ends:', blocks: [
        { quote: 'From the foundation to the rooftop, we are with you, supporting what matters most. Because everything we do is all about you.', by: 'Ruchira brand positioning' },
      ] },
      { title: 'Three ideas, one emblem', text: 'The mark is built from three ideas, then drawn on a construction grid.', blocks: [
        { cards: [['An arched entrance', 'The doorway: the brand is about homes.', '05a'], ['Wavy roots', 'From the positioning, Rooted in You.', '05b'], ['The letter R', 'For Ruchira.', '05c']] },
        { rows: [['06a', '09a'], ['07a']] },
      ] },
      { title: 'The system', text: 'Monochrome versions, vertical, horizontal and emblem-only lockups, a clear-space rule (keep a space of at least half the logo’s height around it), and six ways not to use the logo.', blocks: [
        { rows: [['08a'], ['10a', '12a'], ['11a']] },
      ] },
      { title: 'Colour and type', text: 'Five colours drawn from wood, earth and moss, and three typefaces: a classic serif for headlines, a clean sans for text and a script for accents.', blocks: [
        { palette: [
          { name: 'White Chocolate', hex: '#EBE5D9', rgb: '235, 229, 217', cmyk: '7, 7, 13, 0' },
          { name: 'Brown Yellow', hex: '#D39F64', rgb: '211, 159, 100', cmyk: '17, 39, 69, 0' },
          { name: 'Redwood', hex: '#59280C', rgb: '89, 40, 12', cmyk: '38, 80, 98, 56' },
          { name: 'Moss Green', hex: '#2E401B', rgb: '46, 64, 27', cmyk: '73, 49, 98, 56' },
          { name: 'Dark Blue', hex: '#001C44', rgb: '13, 30, 66', cmyk: '100, 89, 39, 80' },
        ] },
        { fonts: [
          { role: 'Primary', name: 'Palatino Linotype', css: '"Palatino Linotype", Palatino, "Book Antiqua", serif', sample: 'Ruchira', note: 'Display 80 pt · Heading 56 pt' },
          { role: 'Secondary', name: 'Metropolis', note: 'Subheading 36 pt · Body 24 pt' },
          { role: 'Script', name: 'Nella Sue', note: 'Special headings, 56 pt' },
        ] },
      ] },
      { title: 'Luxury, literally rooted', text: 'The campaign shows sofas and beds grown from twisted roots, moss and flowers, carrying the line “Rooted in Trust, Built for Generations”. Organic shapes set it apart from the usual real estate visuals of buildings and interiors.', blocks: [
        { rows: [['17a', '18a', '19a'], ['20a'], ['21a', '22a']] },
      ] },
      { title: 'Out of home', text: 'The same visuals on billboards, with the headlines “Rooted in a promise to build better, build greener” and “Rooted in luxury, crafted for the extraordinary”.', rows: [['23a', '24a', '25a'], ['26a']] },
      { title: 'Uniforms and merchandise', text: 'Earthy browns and the gold emblem carried onto suits, shirts and T-shirts.', rows: [['27a', '28a', '31a'], ['29a', '30a', '32a']] },
      { title: 'Stationery', text: 'Business cards, notebook, letterhead, pen and ID cards in teal and copper.', rows: [['33a', '34a'], ['35a', '36a'], ['37a', '37b'], ['38a']] },
    ],
  },
  {
    id: 'terravida', folder: 'terravida', service: 'logos', caseStudy: true, cover: '11a', hero: '02a',
    title: 'Terravida: life from the earth', client: 'Terravida', type: 'Logo · Identity system',
    summary: 'An identity for Terravida, “life from the earth” in Portuguese and Spanish: the Portuguese rooster and the farmland in one mark.',
    challenge: 'Terravida needed a mark rooted in Portuguese heritage that also says, at a glance, that the brand is about farming and organic living.',
    idea: 'The Galo de Barcelos, Portugal’s rooster and a national symbol of faith, good fortune and resilience, with farmland built into its body. One symbol carries both the culture and the eco-conscious, farm-rooted promise.',
    result: 'A logo built on circle geometry, with lockups, font options, a six-colour palette, a pattern, 30 farm icons and applications from signage to merchandise.',
    short: { challenge: 'A mark that says Portuguese heritage and organic farming at once.', result: 'A rooster-and-farmland mark with a full system: palette, type, pattern, icons and applications.' },
    deliver: ['Logo design & construction', 'Lockups & font options', 'Colour & typography', 'Pattern & iconography', 'Applications'],
    chapters: [
      { title: 'Rooster + farmland', text: 'The rooster stands for hope, awakening and cultural pride. The farmland integrates nature and organic living into the cultural icon.', rows: [['02a', '07a']] },
      { title: 'Built on circles', text: 'The crown and tail are constructed first, then the full body.', rows: [['04a', '05a']] },
      { title: 'The system', text: 'Lockups and font options, a pattern derived from the mark, and a set of 30 farm icons.', blocks: [
        { rows: [['06a', '14a'], ['09a', '13a']] },
        { palette: [
          { name: 'Green Oblivion', hex: '#01524B' }, { name: 'Arizona Stone', hex: '#00655E' }, { name: 'Ocean Liner', hex: '#109183' },
          { name: 'Orange Yellow', hex: '#FAB513' }, { name: 'Cosmic Latte', hex: '#FDF9F1' }, { name: 'Yellow Green', hex: '#ADCD36' },
        ] },
        { fonts: [{ role: 'Display', name: 'Organica', note: 'Regular and Rough' }, { role: 'Text', name: 'Poppins', note: 'Light to Bold' }] },
      ] },
      { title: 'In the world', text: '', rows: [['01a', '11a'], ['10a'], ['15a', '16a']] },
    ],
  },
  {
    id: 'fashnfest', folder: 'fashion', service: 'logos', caseStudy: true, cover: '09a', hero: '11a',
    title: 'FashnFest: one stroke of style', client: 'FashnFest', type: 'Logo · Fast-fashion e-commerce',
    summary: 'A logo for FashnFest, a fast-fashion brand that sells through its website, from research to app icons in two weeks.',
    challenge: 'FashnFest competes with ZARA, VANS and H&M. It needed a distinctive, memorable mark that says trendy, accessible and affordable to fashion-conscious shoppers, and works everywhere from the website to packaging.',
    idea: 'An abstract mark that does three things at once: rising curves for growth, a peak that reads as a styled quiff of hair, and a lower stroke that becomes a hand styling it.',
    result: 'A logo, style guide and stationery, delivered between 6 and 18 November 2023, and shown on apparel, app icons and app screens.',
    short: { challenge: 'Stand out against ZARA, VANS and H&M with one memorable mark.', result: 'An abstract mark, style guide and stationery in two weeks.' },
    deliver: ['Research', 'Logo design', 'Style guide', 'Stationery design'],
    chapters: [
      { title: 'Two weeks, nine steps', text: '', blocks: [
        { steps: [['Week 1', 'Research, ideation, then the first, second and third concepts.'], ['Week 2', 'Review, stationery design, the style guide, and final files sent.']] },
        { facts: [['Timeline', '6–18 November 2023'], ['Competitors studied', 'ZARA · VANS · H&M'], ['Typeface', 'Poppins Medium'], ['My role', 'Research, style guide, logo, stationery']] },
      ] },
      { title: 'The mark', text: 'The research pointed to an abstract mark: something a fast-fashion brand can own. The red highlights show the three readings: growth, hair, hand.', rows: [['10a'], ['02a', '03a']] },
      { title: 'In use', text: '', rows: [['09a'], ['11a', '14a'], ['15a'], ['12a', '12b'], ['13a', '13b']] },
    ],
  },
  {
    id: 'eminent', folder: 'ramky', service: 'logos', caseStudy: false, cover: '21a', hero: '10a',
    title: 'The Eminent by Ramky: identity', client: 'Ramky Estates', type: 'Project identity · Guidelines · Stationery',
    summary: 'An identity for The Eminent, a premium project by Ramky Estates: an E monogram, a muted palette and a guideline set.',
    challenge: 'Ramky’s premium project needed its own identity: distinct enough to signal exclusivity, but clearly part of the Ramky family.',
    idea: '“Distinctly Yours.” A sleek E monogram for excellence, locked up with “by Ramky”, on a palette of midnight, fog, mulberry, feather and oak.',
    result: 'Logo construction, lockups, placement and misuse rules, colour, and a stationery and merchandise suite. The same identity then carried the launch campaign.',
    deliver: ['Monogram & logo', 'Lockups', 'Logo guidelines', 'Colour palette', 'Stationery & merchandise'],
    chapters: [
      { title: 'The monogram', text: '', rows: [['09a', '10a'], ['12b', '11a']] },
      { title: 'Lockups and placement', text: 'Vertical, bold and premium for standout branding. Horizontal, balanced for wider visibility. The emblem alone, compact for subtle impact.', rows: [['12a'], ['12c']] },
      { title: 'Colour', text: '', blocks: [
        { palette: [
          { name: 'Midnight', hex: '#231F20' }, { name: 'Fog', hex: '#C0BDB6' }, { name: 'Mulberry', hex: '#3F1817' },
          { name: 'Feather', hex: '#8D7052' }, { name: 'Oak', hex: '#A59986' }, { name: 'Cloud', hex: '#FFFFFF' },
        ] },
        { rows: [['15a', '16a']] },
      ] },
      { title: 'Stationery and merchandise', text: '', rows: [['17a', '18a'], ['21a'], ['19a', '20a']] },
    ],
  },
  {
    id: 'logo-collection', folder: 'logos', service: 'logos', caseStudy: false, cover: '05a', hero: '06a',
    title: 'Logo collection', client: 'Selected clients', type: 'Logo design',
    summary: 'Marks for finance, fintech, film, publishing, software and testing companies.',
    challenge: 'Every business needs a mark that says what it does, at a glance and at any size.',
    idea: 'One clear idea per logo, drawn for the industry it lives in.',
    result: 'Six logos across six industries.',
    deliver: ['Logo design', 'Wordmarks', 'Brand marks'],
    chapters: [
      { title: 'Selected marks', text: '', blocks: [
        { cards: [
          ['Creative Finserve', 'Financial services', '04a'], ['CypherSol', 'Fintech', '05a'], ['Go Pocket Studio', 'Videography & cinematography', '06a'],
          ['RockWrite', 'Writer’s publication', '07a'], ['D2R Tech', 'Software solutions & services', '08a'], ['Gigs Tester', 'Software testing', '09a'],
        ] },
      ] },
    ],
  },
  // ── Corporate branding ──
  {
    id: 'bmc-cafeteria', folder: 'internal', service: 'corporate', caseStudy: true, cover: '08a', hero: '04b',
    title: 'Pune, on the walls of BMC', client: 'BMC Software', type: 'Internal branding · Cafeteria design',
    summary: 'BMC Software’s Pune cafeteria, turned into a tribute to the city: four Pune landmarks illustrated across a pillar, two walls and a corner.',
    challenge: 'A modern corporate cafeteria that could have been anywhere in the world. BMC wanted its Pune office to have a “Pune vibe”: a sense of local identity and pride inside a global company.',
    idea: 'Bring the city indoors, one landmark per surface. Each place was matched to the part of the room that suits it: the busy Tulshi Baug market on the central pillar, Peshwe Park and Sarasbaug on the walls, and Shaniwar Wada wrapped around a corner.',
    result: 'Four illustrations made for their exact surfaces, two with story panels about the place, installed in the cafeteria.',
    short: { challenge: 'Give a global company’s Pune cafeteria a sense of place.', result: 'Four Pune landmarks, illustrated for a pillar, two walls and a corner, and installed on site.' },
    deliver: ['Concept', 'Landmark references', 'Four illustrations', 'Story panels', 'Artwork sized for each surface'],
    chapters: [
      { title: 'Tulshi Baug · the pillar', text: 'Pune’s traditional marketplace, full of daily life. Illustrated on the central pillar, it became the room’s focal point. From left: the real market, the illustration, and the pillar on site.', rows: [['03a', '05a', '04b']] },
      { title: 'Peshwe Park · the wall', text: 'The park’s pond and toy train, painted as a calm, green escape. The hanging signboard tells the park’s story: established in 1953 on the grounds of a former Peshwa menagerie. From left: the real park, the illustration, and the wall on site.', rows: [['06a', '08a', '07b']] },
      { title: 'Shaniwar Wada · the corner', text: 'The seat of the Peshwas, wrapped around an inside corner so it reads as architecture rather than a flat print.', rows: [['09a', '11a', '10b']] },
      { title: 'Sarasbaug · the wall', text: 'The temple garden, captioned “A modern day aesthetic interpretation of Sarasbaug, Pune”, for a quieter corner of the room. On the right, the mural going up.', rows: [['12a', '14a', '13b']] },
    ],
  },
  {
    id: 'bmc-snakes', folder: 'snakes', service: 'corporate', caseStudy: true, cover: '15a', hero: '15a',
    title: 'Snakes & Ladder on an office wall', client: 'BMC Software', type: 'Interactive wall · Office experience',
    summary: 'A life-size Snakes & Ladder game that BMC employees play on the office wall itself, designed around a 226.5 × 127.5 inch wall.',
    challenge: 'BMC wanted an interactive game on an office wall to bring teams together. It had to look good and work in practice: where do the pieces go, how does everyone roll the dice, and can people reach the whole board?',
    idea: 'Design the board around the wall. A site recce mapped the switchboards and the reachable area, so the 180 × 60 inch board starts 20 inches from the floor and stops at 80 inches. The tiles carry everyday office moments, and the Tech Super Squad characters become the playing pieces.',
    result: 'An installed game wall. Custom transparent acrylic shelves hold the pieces, chosen after magnetic vinyl was rejected for cost, so the game stays playable without cluttering the design.',
    short: { challenge: 'Turn an ordinary office wall into a game that brings teams together.', result: 'A life-size, playable board, with acrylic shelves for the character pieces, installed on site.' },
    deliver: ['Site recce & measurements', 'Two material concepts', 'Board structure & layout', 'Final board artwork', '10 character game pieces'],
    chapters: [
      { title: 'The wall and its limits', text: 'The starting point: a blank wall. The recce sketch records its size and the offsets around the switchboards, which the design could not overlap.', blocks: [
        { facts: [['Wall', '226.5 × 127.5 in'], ['Board', '180 × 60 in'], ['Starts at', '20 in from the floor'], ['Highest point', '80 in']] },
        { rows: [['04a', '05a']] },
      ] },
      { title: 'Two ways to hold the pieces', text: 'Concept 1 cut the board from magnetic vinyl, with metal pieces. The client rejected it because magnetic vinyl is costly. Concept 2, which was approved and built, uses custom transparent acrylic shelves: 8 in long, 1 in deep and 2 in high, with a 0.25 in lip. The pieces are easy to move and see, and the wall stays clean.', rows: [['06a', '06b']] },
      { title: 'From track to board', text: 'First the winding track, then the positions of the snakes and ladders, then the final board. Its tiles carry office life: onboarding, code reviews, deadlines, compliance training and a 100% CSAT.', rows: [['08a', '09a'], ['10a']] },
      { title: 'The players', text: 'The ten Tech Super Squad characters, vinyl printed on 2 × 4 inch acrylic, one for each tech domain.', rows: [['12a']] },
      { title: 'Installed', text: '', rows: [['14a', '15a']] },
    ],
  },
  {
    id: 'bmc-squad', folder: 'character', service: 'corporate', caseStudy: false, cover: '13a', hero: '04a',
    title: 'The Tech Super Squad', client: 'BMC Software', type: 'Character design · Internal branding',
    summary: 'Ten mascot characters, one for each tech role at BMC, made to make internal initiatives more engaging.',
    challenge: 'Internal communication at a software company is easy to ignore. BMC wanted employees to connect with their work and their colleagues on a more personal level.',
    idea: '“Crafting your tech story, character by character.” Every tech role gets its own hero, from the Bug Buster to the Firewall Champ, and each one acts as a visual ambassador for that role.',
    result: 'A squad of ten characters, each with a name, a one-line personality and its own colour. They also became the game pieces of the Snakes & Ladder wall.',
    deliver: ['Character concepts', '10 character cards', 'Names & one-line personalities', 'Game-piece artwork'],
    chapters: [
      { title: 'Meet your Tech Super Squad', text: 'The characters were generated with Midjourney AI, then art-directed and finished as cards with a name and a line each.', blocks: [
        { cards: [
          ['Bug Buster', 'The meticulous problem-solver, fearless in tackling software glitches.', '04a'],
          ['Cloud Conqueror', 'The visionary architect, mastering the vastness of cloud infrastructure.', '05a'],
          ['Code Cruncher', 'The brilliant developer, effortlessly navigating lines of code.', '06a'],
          ['Data Diva', 'The insightful analyst, transforming raw data into actionable intelligence.', '07a'],
          ['Debug King', 'The wise troubleshooter, reigning supreme over system anomalies.', '08a'],
          ['Patch Pro', 'The diligent maintainer, ensuring systems are always updated and secure.', '09a'],
          ['Script Master', 'The automation wizard, crafting elegant solutions with code.', '10a'],
          ['System Monk', 'The calm guardian, ensuring system stability and harmony.', '11a'],
          ['Network Ninja', 'The agile connector, ensuring seamless data flow and network integrity.', '12a'],
          ['Firewall Champ', 'The ultimate protector, safeguarding digital assets with unwavering defence.', '13a'],
        ] },
      ] },
    ],
  },
  // ── Websites & dashboards ──
  {
    id: 'getsetlearn', folder: 'gsl', service: 'web', caseStudy: true, cover: '01a', hero: '01a',
    live: 'https://www.getsetlearn.info/',
    showcase: {"kicker":"Website design · getsetlearn.info","headline":"Get Set Learn","lead":"I designed the website for Get Set Learn, an Arvind Mafatlal Group company that brings AI, STEM and robotics, entrepreneurship and life skills into schools across India. Seven programmes, events, press and a demo form, on one design system.","hero":{"desktop":"home","phone":"m-home"},"numbers":[["12","pages shown here"],["7","programmes on one template"],["12","sections on the home page"],["1","action colour, everywhere"]],"tour":{"page":"home","full":10303,"title":"Scroll to walk through it.","stops":[[0,"Banner","The latest event or season, front and centre."],[702,"What’s happening","Round story highlights: events, competitions, news."],[1016,"Four tracks","“Something built in every grade”, one tab per track."],[2060,"Programmes","Cards for every programme, bootcamp and AI course."],[3040,"Partners","Ten partners, one Indian classroom."],[3900,"Mentors","The founders who take the masterclasses."],[4683,"Outcomes","Numbers from schools already running it."],[5300,"On the day","Photo sets from real GSL events."],[6680,"Schools","Schools that already run it."],[7260,"Press","Featured coverage and awards."],[8090,"On film","Two minutes with a school leader."],[8962,"Book a demo","A short form, with phone, email and WhatsApp beside it."]]},"wire":{"title":"Structure first, then the look.","text":"Every page started as a grey wireframe: what goes where, and in what order. Drag the handle to see the finished design over it.","items":[["home","Home"],["aiq","Programme page"],["story","Our Story"]]},"programmes":{"title":"Seven programmes. One page template.","text":"Each programme page answers the same questions in the same order: key facts, outcomes, what’s inside, the year’s journey, what’s included, FAQs, and the demo form. A principal comparing two programmes always knows where to look.","pages":["aiq","vex","stem","yp","life","aiboot","film"]},"mobile":{"title":"Built for one thumb.","text":"The same pages on a phone: the menu folds away, the track tabs stack, cards turn into swipeable rows, and “Book a demo” stays within reach.","pages":["m-home","m-aiq"]},"more":{"title":"Story, press, events and contact.","pages":["story","media","seen","contact"]},"system":{"title":"School blue for trust. Teal for action.","text":"A deep blue carries the brand; one bright teal marks every button and next step, so the eye always knows where to click. Montserrat for headlines, Nunito Sans for reading.","palette":[["School blue","#073393",4],["Deep navy","#062976",2],["Action teal","#00D8B9",2],["Ghost white","#F8F8FF",3],["Ink","#212121",1]],"type":[["Headlines","Montserrat","'Montserrat',sans-serif","Four tracks. Something built in every grade."],["Reading","Nunito Sans","'Nunito Sans',sans-serif","Students learn to build with AI, not only use it."]]},"end":"Every page you saw here is live. Open it on your laptop and your phone.","pages":{"home":{"title":"Home","note":"","w":900,"h":6512},"story":{"title":"Our Story","note":"Why the company exists, four beliefs and a timeline","w":900,"h":4840},"aiq":{"title":"AI Quotient (AIQ)","note":"AI, robotics and IoT · grades 6 to 10","w":900,"h":5651},"vex":{"title":"VEX Robotics","note":"Robotics in class and on the competition floor","w":900,"h":9354},"contact":{"title":"Contact","note":"Visit, call or write","w":900,"h":1473},"stem":{"title":"STEAM Innovators","note":"Project-based STEM and robotics · grades 1 to 10","w":900,"h":6127},"yp":{"title":"Young Pioneers","note":"Entrepreneurship · grades 7 to 10, three years","w":900,"h":7843},"life":{"title":"Life Skills","note":"With Harvard Business Impact · grades 7 to 12","w":900,"h":3747},"aiboot":{"title":"AI with IIT Guwahati","note":"A six-hour AI storytelling bootcamp","w":900,"h":4169},"film":{"title":"AI Filmmaking","note":"With Prismix Studios · grades 6 to 10","w":900,"h":3014},"media":{"title":"Media & Events","note":"From classrooms to the world stage","w":900,"h":3364},"seen":{"title":"As Seen In","note":"Press coverage, 2022 to 2026","w":900,"h":4215},"m-home":{"title":"Home","note":"","w":390,"h":13378},"m-aiq":{"title":"AI Quotient (AIQ)","note":"","w":390,"h":10271}}},
    title: 'Get Set Learn: website design', client: 'Get Set Learn', type: 'Website · Site map · UX flow · UI design',
    summary: 'The website for Get Set Learn, an Arvind Mafatlal Group company that brings AI, STEM and robotics, entrepreneurship and life skills into K-12 schools across India.',
    challenge: 'Seven programmes, partners like IIT Guwahati, VEX Robotics, Qualcomm, Arduino and Harvard Business Impact, events, press and a store. The person deciding is a principal or school head with little time. The site had to help them find the right programme for their grades, trust it, and book a demo.',
    idea: 'Build every page around one reader and one action. The home page moves a visitor from “what is this” to proof to a demo form. Every programme page uses the same template, answering a principal’s questions in the order they ask them.',
    result: 'A site of more than fifteen pages on one design system, with a “Book a demo” button in the header and a demo form at the end of every key page, feeding straight into the sales CRM. It works on phones too.',
    short: { challenge: 'Seven programmes and ten partners, explained to a busy principal.', result: 'One site map, one flow and one programme template, all leading to “Book a demo”.' },
    deliver: ['Site map', 'User flow', 'Page structure & wireframes', 'UI design', 'Programme page template', 'Mobile layouts'],
    chapters: [
      { title: 'Who it’s for', text: 'The site speaks to the person who decides what goes into a school timetable. You can see it in the details: the demo form asks for school name, role and the grades of interest, and the FAQs are titled “What principals ask us.”', blocks: [
        { facts: [['Audience', 'Principals, management and academic heads'], ['Main action', 'Book a demo, in person or online'], ['Form fields', 'Name · work email · mobile · school · role · grades'], ['Leads go to', 'The sales CRM (Zoho), straight from the form']] },
      ] },
      { title: 'Site map', text: 'Five menu items and one button. Programmes sit under one “Solutions” menu, events and press under “Media & Events”, and “Book a demo” stays visible in the header on every page.', blocks: [
        { sitemap: { root: 'Home', children: [
          ['Our Story'],
          ['Solutions', ['STEAM Innovators', 'Young Pioneers', 'AI Quotient (AIQ)', 'VEX Robotics', 'Life Skills with Harvard Business Impact', 'AI with IIT Guwahati', 'AI Filmmaking with Prismix Studios']],
          ['GSL AI · Store · Showcase', ['Separate sites, linked from the menu']],
          ['Media & Events', ['All events', 'Future Ready Conclave', 'Young Pioneers Launchpad', 'VEX Robotics season', 'Dinosaurs Among Us', 'As seen in', 'Skills for All']],
          ['Contact Us'],
          ['Book a demo', ['In the header of every page']],
        ] } },
      ] },
      { title: 'The flow: from curious to booked', text: 'A principal rarely arrives ready to buy. The home page takes them from what’s new, to the four tracks, to the proof, and then to the form.', blocks: [
        { flow: [['Land', 'Banner carousel and “What’s happening”: the latest events and news.'], ['Pick a track', 'AI and coding, robotics and STEM, entrepreneurship, or creativity and life skills.'], ['Trust it', 'Partners, mentors, outcomes, schools, press and films.'], ['Go deeper', 'A programme page answers the detailed questions.'], ['Book a demo', 'A short form, straight into the CRM.']] },
      ] },
      { title: 'The home page, section by section', text: 'Twelve sections, each answering the next question a school leader has. Wireframes on the left, the finished design on the right.', blocks: [
        { steps: [['Banner', 'What’s rolling now, with a link to the highlights.'], ['What’s happening', 'Round story highlights: events, competitions, news.'], ['Four tracks', '“Something built in every grade.” One tab per track.'], ['Programmes', 'Cards for each programme, bootcamp and AI course.'], ['Partners', 'Ten partners, one Indian classroom.'], ['Mentors', 'The founders who run the masterclasses.'], ['Outcomes', 'Numbers from schools already running it.'], ['On the day', 'Photo sets from real GSL events.'], ['Schools', 'Schools that already run it.'], ['Press', 'Featured press and awards.'], ['On film', 'Two minutes with a school leader.'], ['Book a demo', 'The form, with phone, email and WhatsApp beside it.']] },
        { rows: [['01w', '01a'], ['03w', '03a'], ['05w', '05a'], ['07w', '07a']] },
        { rows: [['02a'], ['04a', '06a']] },
      ] },
      { title: 'One template for every programme', text: 'Each programme page follows the same order, so a principal comparing AIQ with VEX Robotics finds the same answers in the same place: the key facts first, then the outcomes, what’s inside, how the year runs, what arrives, the FAQs, and the form.', blocks: [
        { steps: [['Hero + key facts', 'Grades, sessions, frequency, curriculum, and a brochure download.'], ['The outcome', '“What a student is like at the end of it.”'], ['What’s inside', 'An accordion: open any part to see what it holds.'], ['The journey', 'Seven stages, shown as a scroll-driven timeline.'], ['What they walk away with', 'Certificates, portfolio, reports, badges.'], ['What’s included', 'Everything that arrives with the programme.'], ['What principals ask us', 'The FAQ, written as the real questions.'], ['Book', 'The same demo form, tuned to the programme.']] },
        { rows: [['08w', '08a'], ['15w', '15a']] },
        { rows: [['09w', '09a'], ['10w', '10a']] },
        { rows: [['11a', '17a'], ['12w', '12a'], ['13a'], ['14w', '14a']] },
        { rows: [['16a', '18a']] },
      ] },
      { title: 'Our Story', text: 'The About page opens with the question the company was founded to answer, then sets out four decisions behind everything it builds, and a timeline from 2022 to today.', rows: [['19w', '19a'], ['20w', '20a'], ['21a'], ['22a']] },
      { title: 'On a phone', text: 'The same flow, stacked for one thumb: the menu folds away, the tabs scroll sideways, and the form stays short.', rows: [['23w', '23a', '24a', '25a'], ['26w', '26a', '27a', '28a', '29a']] },
      { title: 'Design system', text: 'A deep school-blue for trust, a bright teal for every action, and two typefaces: Montserrat for headings, Nunito Sans for reading.', blocks: [
        { palette: [{ name: 'School blue', hex: '#073393' }, { name: 'Deep navy', hex: '#062976' }, { name: 'Action teal', hex: '#00D8B9' }, { name: 'Ghost white', hex: '#F8F8FF' }, { name: 'Ink', hex: '#212121' }] },
        { fonts: [{ role: 'Headings', name: 'Montserrat', note: 'Bold, for every headline and button' }, { role: 'Body', name: 'Nunito Sans', note: 'For reading: cards, FAQs and forms' }] },
      ] },
    ],
  },
];

// Short list for cards and the 3D panels
export const WORK = PROJECTS.map((p) => ({
  id: p.id, title: p.title, client: p.client, service: p.service, summary: p.summary,
  cat: SERVICES.find((s) => s.id === p.service).title,
  cover: `work/${p.folder}/${p.cover}${p.one ? '' : '-s'}.webp`, coverL: `work/${p.folder}/${p.cover}.webp`, caseStudy: !!p.caseStudy, link: `project.html?p=${p.id}`,
}));

export const PROCESS = [
  { title: 'Understand', body: 'Your business, your audience, and the real problem behind the brief.' },
  { title: 'Find the idea', body: 'One clear creative idea that everything else hangs on.' },
  { title: 'Design', body: 'Logos, layouts, screens or storyboards, shaped with your feedback.' },
  { title: 'Produce', body: 'Edits, motion and every asset, finished properly in every format.' },
  { title: 'Deliver', body: 'Ready-to-use files and guidelines, so it stays consistent after I’m gone.' },
];

// The intro story. Each line has a voice clip in /public/voice and a 'beat' that drives the visuals:
// face = your particle portrait forms · think = camera moves in · brain = the face becomes a glowing brain
// sparks = inside the brain, sparks light · connect = sparks link · mind = the studio appears
// node:<id> = fly to a service · you = the visitor's light · spark · galaxies = pull far back · invite · look
// Swap the mp3s for recordings of your own voice any time (same file names).
export const STORY = [
  { text: 'Hi. I’m Haris.', voice: 'voice/01.mp3', beat: 'face' },
  { text: 'Before you tell me what you need… let me show you how I think.', voice: 'voice/02.mp3', beat: 'think' },
  { text: 'For years, I’ve been the extra pair of hands behind agencies and brand teams… turning their briefs into creative solutions.', voice: 'voice/03.mp3', beat: 'brain' },
  { text: 'Every brand… every brief I couldn’t stop thinking about… left a spark.', voice: 'voice/04.mp3', beat: 'sparks' },
  { text: 'And slowly, the sparks began to connect.', voice: 'voice/05.mp3', beat: 'connect' },
  { text: 'This is my studio.', voice: 'voice/06.mp3', beat: 'mind' },
  { text: 'Social media and campaigns… one idea, from the first post to the last hoarding.', voice: 'voice/07.mp3', beat: 'node:social' },
  { text: 'Video and motion… stories that stop the scroll.', voice: 'voice/08.mp3', beat: 'node:video' },
  { text: 'Logos and branding… so people remember you at first glance.', voice: 'voice/09.mp3', beat: 'node:logos' },
  { text: 'Corporate branding… brands people can feel, right inside the office.', voice: 'voice/10.mp3', beat: 'node:corporate' },
  { text: 'And websites and dashboards… beautiful, and easy to use.', voice: 'voice/11.mp3', beat: 'node:web' },
  { text: 'And this… is you.', voice: 'voice/12.mp3', beat: 'you' },
  { text: 'A new spark. Maybe an agency with a pitch on Monday… or a brand team with more work than hands.', voice: 'voice/13.mp3', beat: 'spark' },
  { text: 'I plug into your team, match your style, and keep your deadlines… because together, we make something bigger.', voice: 'voice/14.mp3', beat: 'galaxies' },
  { text: 'So tell me… what are we building?', voice: 'voice/15.mp3', beat: 'invite' },
  { text: 'Or just look around… open any light to step inside.', voice: 'voice/16.mp3', beat: 'look' },
];

// Voice credit (required by the voice's CC BY-SA 4.0 licence while the generated voice is used)
export const VOICE_CREDIT = 'Voice: Piper “Northern English Male” (CC BY-SA 4.0)';

