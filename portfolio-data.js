/* ==========================================================================
   SHAHAN EP. — Portfolio Data & Editable Configuration
   --------------------------------------------------------------------------
   1) Add your actual project images/videos inside assets/projects/ and
      list them in OWNER_PROJECTS below.
   2) Edit EXPERIENCE_TIMELINE entries once dates, employers, and job
      descriptions are verified.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  // Keep empty until real project files are added in assets/projects/
  // Example entry:
  // {
  //   id: 'proj-01',
  //   title: 'Your Real Project Title',
  //   category: 'Event Posters', // Must match one of the 7 category names
  //   image: 'assets/projects/my-poster.jpg',
  //   year: '2026',
  //   description: 'Short creative notes about this artwork.'
  // }
  OWNER_PROJECTS: [
    {
      id: 'proj-zoria-logo',
      title: 'Zoria — Brand Logo Design',
      category: 'Branding and Logo Design',
      image: 'assets/projects/zoria-brand-logo.png',
      fit: 'contain',
      year: 'OWNER WORK',
      description: 'Original brand identity and logo mark presentation supplied by Shahan EP.'
    },
    {
      id: 'proj-zoria-id-card',
      title: 'Zoria — Brand ID Card & Lanyard',
      category: 'Branding and Logo Design',
      image: 'assets/projects/zoria-id-card.jpg',
      year: 'OWNER WORK',
      description: 'Corporate ID card and branded lanyard mockup for Zoria.'
    }
  ],

  // Curated category frames displayed while OWNER_PROJECTS is empty
  // (No invented client projects — strictly represents the 7 categories)
  CATEGORY_SHOWCASE_SLOTS: [
    {
      id: 'slot-event',
      category: 'Event Posters',
      code: '01 / POSTERS',
      headline: 'EVENT POSTERS',
      subtitle: 'High-impact key visuals, stage flyers, and event announcements crafted for maximum visual pull.',
      suggestedPath: 'assets/projects/event-poster-01.jpg'
    },
    {
      id: 'slot-festival',
      category: 'Festival Posters',
      code: '02 / FESTIVAL',
      headline: 'FESTIVAL POSTERS',
      subtitle: 'Vibrant cultural, music, and seasonal festival poster designs infused with bold typography and mood.',
      suggestedPath: 'assets/projects/festival-poster-01.jpg'
    },
    {
      id: 'slot-branding',
      category: 'Branding and Logo Design',
      code: '03 / IDENTITY',
      headline: 'BRANDING & LOGO DESIGN',
      subtitle: 'Custom logomarks, typography systems, and cohesive brand identity assets.',
      suggestedPath: 'assets/projects/brand-logo-01.jpg'
    },
    {
      id: 'slot-social',
      category: 'Social Media Creatives',
      code: '04 / SOCIAL',
      headline: 'SOCIAL MEDIA CREATIVES',
      subtitle: 'Scroll-stopping feed posts, carousels, campaign creatives, and digital promo kits.',
      suggestedPath: 'assets/projects/social-creative-01.jpg'
    },
    {
      id: 'slot-manipulation',
      category: 'Photo Manipulation',
      code: '05 / COMPOSITING',
      headline: 'PHOTO MANIPULATION',
      subtitle: 'Cinematic compositing, lighting fusion, surreal concepts, and detailed visual retouching.',
      suggestedPath: 'assets/projects/photo-manipulation-01.jpg'
    },
    {
      id: 'slot-digital',
      category: 'Digital Artwork',
      code: '06 / ARTWORK',
      headline: 'DIGITAL ARTWORK',
      subtitle: 'Original illustrations, brush-textured digital art, and expressive visual explorations.',
      suggestedPath: 'assets/projects/digital-artwork-01.jpg'
    },
    {
      id: 'slot-video',
      category: 'Video Editing',
      code: '07 / MOTION',
      headline: 'VIDEO EDITING',
      subtitle: 'Dynamic promo reels, kinetic edits, transitions, and rhythmic visual content.',
      suggestedPath: 'assets/projects/video-edit-01.mp4'
    }
  ],

  // Editable Experience Timeline — update dates, employers, and descriptions once verified
  EXPERIENCE_TIMELINE: [
    {
      period: '[Year – Present · Editable]',
      status: 'Pending Verification',
      role: 'Graphic Designer & Visual Creator (Freelance / Independent)',
      organization: '[Studio / Independent Practice — Editable]',
      description: 'Placeholder entry: Update with verified dates, client collaborations, or design studio roles across poster design, branding, social media creatives, photo manipulation, and video editing.'
    },
    {
      period: '[Year – Year · Editable]',
      status: 'Pending Verification',
      role: '[Previous Design Role / Internship — Editable]',
      organization: '[Company / Agency Name, Kerala — Editable]',
      description: 'Placeholder entry: Replace with verified employer name, tenure dates, and key creative responsibilities once confirmed.'
    },
    {
      period: '[Year · Editable]',
      status: 'Pending Verification',
      role: '[Creative Foundation / Education — Editable]',
      organization: '[Institution / Training — Editable]',
      description: 'Placeholder entry: Add verified graphic design, visual arts, or multimedia education details here.'
    }
  ]
};
