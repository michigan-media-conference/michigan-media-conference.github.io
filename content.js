/* =====================================================================
   M2C website content — edit this file, not index.html.
   Anything marked PLACEHOLDER needs real info before launch.
   - Leave linkedin: '' and the name shows as plain text (no link).
   - Headshots: put photos in a "photos" folder next to index.html and set
     photo: 'photos/firstname-lastname.jpg'. No photo = "headshot coming soon".
   - Logos: put logo files in a "logos" folder and set logo: 'logos/name.png'.
     No logo = the name is set in type instead.
   ===================================================================== */
window.M2C = {
  config: {
    email: 'michiganmediaconference@gmail.com',   // contact email; also receives interest-list sign-ups
    instagram: '',                                // optional: full URL
    linkedin: '',                                 // optional: org LinkedIn URL
    // Interest-list form: paste a form endpoint (e.g. Formspree) to collect sign-ups.
    // Left blank, the form opens a filled-in email to the address above for the person to send.
    interestFormEndpoint: '',
    summitDate: '',                               // 'YYYY-MM-DD' — turns on the live "Happening now" marker
    summitPlace: 'Location to be announced',      // PLACEHOLDER
    programDraft: true                            // shows the "draft program" notice until you set false
  },

  taglines: [
    'Bringing media leaders. Building media leaders.',
    'Connecting media leaders with the leaders and best.'
  ],

  // HOME — the summit's programming areas (from the brand doc), one magazine page each.
  // medium picks the artwork: stream, ads, cover, broadcast, film, social, pass.
  // The one-line descriptions are draft copy: edit freely.
  areas: [
    { title: 'Tech in media', medium: 'stream', label: 'Platforms', text: 'Streaming, platforms and the products that carry media to audiences.' },
    { title: 'Ad sales & data science', medium: 'ads', label: 'Advertising', text: 'How media gets paid for: selling, buying and measuring attention.' },
    { title: 'Creative careers', medium: 'cover', label: 'Publication', text: 'Design, content and the ideas behind every campaign and cover.' },
    { title: 'Broadcast & journalism', medium: 'broadcast', label: 'Broadcast', text: 'News, sports and live TV, from the newsroom to the control room.' },
    { title: 'Entertainment', medium: 'film', label: 'Film & TV', text: 'Film, television, music and the studios that make them.' },
    { title: 'Influencer marketing', medium: 'social', label: 'Social media', text: 'Creators, brands and the partnerships between them.' },
    { title: 'Early career pathways', medium: 'pass', label: 'Careers', text: 'Internships, programs and how students land the first role.' }
  ],

  // TEAM tab — the students who run M2C (from the M2C Web Meeting Assets doc).
  team: [
    { group: 'Executive board', name: 'Rhiju Chakraborty', role: 'President', linkedin: 'https://www.linkedin.com/in/rhiju-chakraborty', photo: 'photos/rhiju-chakraborty.jpg' },
    { group: 'Executive board', name: 'Thomas Fletcher', role: 'VP, Finance', linkedin: 'https://www.linkedin.com/in/thomasfletch/', photo: 'photos/thomas-fletcher.jpg' },
    { group: 'Executive board', name: 'Sadie-Grace Richardson', role: 'VP, Internal', linkedin: 'https://www.linkedin.com/in/sadie-grace-richardson/', photo: 'photos/sadie-grace-richardson.jpg' },
    { group: 'Executive board', name: 'Annabelle Ye', role: 'VP, Design', linkedin: 'https://www.linkedin.com/in/annabelleye/', photo: 'photos/annabelle-ye.jpg' },
    { group: 'Executive board', name: 'Mackenzie Rooney', role: 'VP, Marketing', linkedin: 'https://www.linkedin.com/in/mackenzie-rooney-umich/', photo: 'photos/mackenzie-rooney.jpg' },
    { group: 'Executive board', name: 'Samantha Liu', role: 'VP, Partnerships', linkedin: 'https://www.linkedin.com/in/samanthamliu/', photo: 'photos/samantha-liu.jpg' },
    { group: 'Executive board', name: 'Jacqueline Thorez', role: 'VP, Partnerships', linkedin: 'https://www.linkedin.com/in/jacquelinethorez/', photo: 'photos/jacqueline-thorez.jpg' },
    { group: 'Executive board', name: 'Ella Gurfein', role: 'VP, Merchandising', linkedin: 'https://www.linkedin.com/in/ella-gurfein-228442275/', photo: 'photos/ella-gurfein.jpg' },
    { group: 'Executive board', name: 'Priscilla Xu', role: 'VP, Event Planning', linkedin: 'https://www.linkedin.com/in/priscillaxu1/', photo: 'photos/priscilla-xu.jpg' },
    { group: 'Chairs', name: 'Justin Chen', role: 'Finance Chair', linkedin: 'https://www.linkedin.com/in/justin-chenn/', photo: 'photos/justin-chen.jpg' },
    { group: 'Chairs', name: 'Caleb King', role: 'Partnerships Chair', linkedin: 'https://www.linkedin.com/in/caleb-king-936b03321/', photo: 'photos/caleb-king.jpg' },
    { group: 'Chairs', name: 'Lila Allen', role: 'Partnerships Chair', linkedin: 'https://www.linkedin.com/in/lila-allen-/', photo: 'photos/lila-allen.jpg' },
    { group: 'Chairs', name: 'Caroline Kegg', role: 'Design Chair', linkedin: 'https://www.linkedin.com/in/caroline-kegg-948710361/', photo: 'photos/caroline-kegg.jpg' },
    { group: 'Chairs', name: 'Vera Lin', role: 'Event Planning Chair', linkedin: 'https://www.linkedin.com/in/vera--lin?utm_source=share_via&utm_content=profile&utm_medium=member_ios', photo: 'photos/vera-lin.jpg' }
  ],

  // TEAM tab — full-page group photos in the board magazine.
  // The first opens the issue (after the contents page); any others close it (before the back cover).
  groupPhotos: [
    { photo: 'photos/group-board.jpg', kicker: 'The board', caption: 'The founding M2C board, 2026–27.' },
    { photo: 'photos/group-signs.jpg', kicker: 'See you there', caption: 'Next stop: the 2027 summit.' }
  ],

  // TEAM tab — "Where we've been" logo strip (companies from the doc).
  // Each needs a name; logo is optional (without one the name shows as text). size scales a logo that looks small (1 = normal).
  whereWeveBeen: [
    { name: 'NBCUniversal', logo: 'logos/featured/nbcuniversal.svg' },
    { name: 'Publicis Groupe', logo: 'logos/featured/publicis.svg', size: 1.35 },
    { name: 'FOX Entertainment', logo: 'logos/featured/fox-entertainment.svg' },
    { name: 'Spark Foundry', logo: 'logos/featured/spark-foundry.svg' },
    { name: 'DIRECTV', logo: 'logos/featured/directv.svg' },
    { name: 'Warner Bros. Discovery', logo: 'logos/featured/warner-bros-discovery.svg' }
  ],

  // SPEAKERS tab — the board is holding panelists until everyone is confirmed (next semester).
  // Add them here then: { id: 's1', name: '', title: '', company: '', role: 'Keynote'|'Panelist'|'Moderator'|'Workshop lead', linkedin: '', photo: '' }
  speakers: [],

  // Companies sending recruiters to the summit — add when confirmed: { company: '', note: 'Recruiter session', url: '' }
  recruiters: [],

  // Recruitment timeline — PLACEHOLDER dates.
  timeline: [
    { when: 'Date TBA', title: 'Interest list opens', text: 'Add your name to hear first when applications open.' },
    { when: 'Date TBA', title: 'Info sessions', text: 'Meet the board, hear how the summit comes together, and ask anything.' },
    { when: 'Date TBA', title: 'Applications open', text: 'Submit a short application. Every major is welcome.' },
    { when: 'Date TBA', title: 'Interviews', text: 'A relaxed conversation with members of the board.' },
    { when: 'Date TBA', title: 'Welcome to M2C', text: 'Decisions go out and new members join a committee.' }
  ],

  // What to expect — draft copy, confirm with the board.
  expect: [
    { title: 'Application form', text: 'Your name, year, major, and which parts of the summit you’d like to help build.' },
    { title: 'Résumé', text: 'A one-page résumé. No media experience required: show us what you’re curious about.' },
    { title: 'Short answers', text: 'Two or three short questions about why media interests you and what you’d bring.' },
    { title: 'Interview', text: 'A short, conversational chat with the board. Come as you are.' }
  ],

  // Summit program — empty for now, so the page shows "To be announced".
  // Add sessions when confirmed. Times are 24h 'HH:MM'; speakers is a list of speaker ids:
  // { start: '09:00', end: '09:45', title: 'Opening keynote', track: 'Keynote', room: 'Room name', speakers: ['s1'] },
  schedule: [],

  // Food & vendors — empty for now, so the page shows "To be announced". Add them when confirmed:
  // { name: 'Vendor name', type: 'Food', note: 'Served at lunch', url: '' },
  vendors: [],

  // Partners (from the doc). featured: true = shown bigger (the biggest partnership).
  // One more partner is still to come: add it here.
  partners: [
    { name: 'University of Michigan Communication & Media', url: 'https://lsa.umich.edu/comm', logo: 'logos/umich-comm-media.png', featured: true },
    { name: 'WOLV-TV', url: 'https://www.wolvtv.org', logo: 'logos/wolv-tv.png' },
    { name: 'M-agination', url: 'https://www.m-aginationfilms.com', logo: 'logos/m-agination.png' },
    { name: 'Michigan Advertising & Marketing', url: 'https://umichmam.org', logo: 'logos/mam.png' },
    { name: 'The Michigan Daily', url: 'https://www.michigandaily.com', logo: 'logos/michigan-daily.png' },
    { name: 'Kappa Theta Pi (KTP)', url: 'https://www.ktpmichigan.com', logo: 'logos/ktp.png' }
  ]
};
