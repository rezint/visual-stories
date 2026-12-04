/**
 * Parth Damor Photography Portfolio Database
 * 100% Authentic & Transparent Information:
 * Professional exposure: Exclusively with The Binge Town (Ahmedabad)
 * Noir, Aurum, Ruby, Topaz, Garnet are the 5 custom themed celebration rooms inside The Binge Town.
 * Plus independent self-practice light studies. Zero fabricated clients.
 */

const photographyData = [
    {
        id: "binge-town-celebrations",
        category: "events",
        categoryLabel: "Live Celebrations",
        title: "The Binge Town // Live Celebrations & Guest Memories",
        shortDesc: "Capturing emotional private celebrations, candid laughter, and atmospheric theater ambience at The Binge Town Ahmedabad.",
        coverImage: "assets/binge_town_cover.jpg",
        date: "2025 - 2026",
        location: "The Binge Town, Ahmedabad",
        venueContext: "The Binge Town Private Theatre",
        cameraGear: "iPhone Pro System & Mirrorless Setup",
        lighting: "Ambient Theatre Mood Lighting, Sparklers & Fog",
        role: "Assistant Shift In-Charge & Visual Creator",
        aspect: "wide",
        story: "Mini-theater celebrations present a unique photographic challenge: high-contrast dark environments punctuated by glowing screens, party neons, and delicate candlelight. Over 6 months of hands-on shooting at The Binge Town, I captured real customer milestones—cake cuttings, birthday surprises, and romantic date nights—ensuring guests left with memories they cherish.",
        technique: "Leveraged wide-aperture optics and selective spot metering to protect highlight details on guests' faces while letting theater backgrounds fall into rich, velvety shadows. Kept natural skin tones intact amidst saturated multi-color LEDs.",
        takeaway: "True celebration photography isn't about staged poses; it's about anticipating the exact split-second of unposed joy.",
        gallery: [
            {
                url: "assets/binge_town_1.png",
                caption: "Guest celebration setup with ambient theatre mood",
                tag: "Celebration Milestone"
            },
            {
                url: "assets/binge_town_2.png",
                caption: "Celebration table decor and milestone details",
                tag: "Decor Details"
            },
            {
                url: "assets/binge_town_3.png",
                caption: "Mini-theatre celebration milestone setup",
                tag: "Event Atmosphere"
            }
        ]
    },
    {
        id: "binge-town-noir",
        category: "rooms",
        categoryLabel: "Binge Town Themed Rooms",
        title: "The Binge Town // Noir Room (Dark Acoustics & Neon)",
        shortDesc: "The flagship dark-themed private theater room at The Binge Town, featuring deep acoustic walls and electric neon rim accents.",
        coverImage: "assets/noir_room.png",
        date: "2025 - 2026",
        location: "The Binge Town (Noir Room), Ahmedabad",
        venueContext: "Room 1 of 5 at The Binge Town",
        cameraGear: "Mirrorless & Pro Mobile",
        lighting: "High-contrast Electric Neon & Edge Accents",
        role: "Shift In-Charge & Photographer",
        aspect: "tall",
        story: "Noir is the premier dark-aesthetic room inside The Binge Town. Built with black acoustic baffles and vibrant neon artwork, shooting here requires strict highlight protection to keep neon tubes sharp without blowing out the guests seated nearby.",
        technique: "Exposed for highlights to retain edge sharpness of neon tubes, lifting shadow midtones moderately in post to create a cinematic neo-noir look.",
        takeaway: "Mastering deep black levels taught me how shadow negative space frames the celebration.",
        gallery: [
            {
                url: "assets/noir_room.png",
                caption: "The Noir Room - Black Acoustic Interior with Neon Highlights",
                tag: "Binge Town Themed Room"
            }
        ]
    },
    {
        id: "binge-town-aurum",
        category: "rooms",
        categoryLabel: "Binge Town Themed Rooms",
        title: "The Binge Town // Aurum Room (Golden Warmth & Grandeur)",
        shortDesc: "The luxury gold-themed private theater at The Binge Town, designed with warm ambient illumination and premium acoustic geometry.",
        coverImage: "assets/aurum_room.png",
        date: "2025 - 2026",
        location: "The Binge Town (Aurum Room), Ahmedabad",
        venueContext: "Room 2 of 5 at The Binge Town",
        cameraGear: "Ultra-Wide Angle Lens & Pro Mobile",
        lighting: "Warm Gold 2700K Architectural Backlight",
        role: "Shift In-Charge & Photographer",
        aspect: "square",
        story: "Aurum is The Binge Town's signature warm-gold celebration theater. Popular for family celebrations and anniversary dates, the photographic challenge was keeping metallic champagne reflections soft and flattering.",
        technique: "Custom white balance calibration at 3200K to preserve subtle brass and golden tones across acoustic panels without creating yellow skin cast.",
        takeaway: "Controlled color temperature directly communicates hospitality and comfort.",
        gallery: [
            {
                url: "assets/aurum_room.png",
                caption: "The Aurum Room - Golden Champagne Ambient Glow",
                tag: "Binge Town Themed Room"
            }
        ]
    },
    {
        id: "binge-town-ruby",
        category: "rooms",
        categoryLabel: "Binge Town Themed Rooms",
        title: "The Binge Town // Ruby Room (Crimson Intimacy)",
        shortDesc: "The crimson-themed private theater at The Binge Town, tailored for cozy couple celebrations and date-night screenings.",
        coverImage: "assets/ruby_room.png",
        date: "2025 - 2026",
        location: "The Binge Town (Ruby Room), Ahmedabad",
        venueContext: "Room 3 of 5 at The Binge Town",
        cameraGear: "Wide-to-Normal Optics",
        lighting: "Low-Key Crimson Ambient Lamps",
        role: "Shift In-Charge & Photographer",
        aspect: "wide",
        story: "Ruby is The Binge Town's most intimate private theater room. Intense red ambient lighting easily oversaturates digital camera sensors, making this a true masterclass in manual exposure and color gamut control.",
        technique: "Subtle desaturation of extreme red channels with micro-contrast lift across velvet cushions to preserve depth and guest skin clarity.",
        takeaway: "Monochromatic red lighting tests color science understanding like nothing else.",
        gallery: [
            {
                url: "assets/ruby_room.png",
                caption: "The Ruby Room - Deep Crimson Intimacy & Velvet Hues",
                tag: "Binge Town Themed Room"
            }
        ]
    },
    {
        id: "binge-town-topaz",
        category: "rooms",
        categoryLabel: "Binge Town Themed Rooms",
        title: "The Binge Town // Topaz Room (Cyan Mood & Clean Lines)",
        shortDesc: "The modern cool-cyan theater suite at The Binge Town, featuring geometric lighting and reflective metallic textures.",
        coverImage: "assets/topaz_room.png",
        date: "2025 - 2026",
        location: "The Binge Town (Topaz Room), Ahmedabad",
        venueContext: "Room 4 of 5 at The Binge Town",
        cameraGear: "Wide Optics & Stabilized Rig",
        lighting: "Cool Cyan & Soft Blue LED Arrays",
        role: "Shift In-Charge & Photographer",
        aspect: "tall",
        story: "Topaz balances modern cool-tone lighting with celebration comfort. The shoot focused on geometric lines, symmetric seating layouts, and reflective surfaces.",
        technique: "Symmetric wide-angle framing with low-angle perspective to emphasize ceiling height and immersive screen scale.",
        takeaway: "Leading lines in interior spaces guide the viewer's eye straight toward the experience center.",
        gallery: [
            {
                url: "assets/topaz_room.png",
                caption: "The Topaz Room - Cool Cyan LED Ambiance",
                tag: "Binge Town Themed Room"
            }
        ]
    },
    {
        id: "binge-town-garnet",
        category: "rooms",
        categoryLabel: "Binge Town Themed Rooms",
        title: "The Binge Town // Garnet Room (Emerald & Amber Glow)",
        shortDesc: "The dual-tone green and amber theater room at The Binge Town, combining cozy aesthetics with festive ambient lighting.",
        coverImage: "assets/garnet_room.png",
        date: "2025 - 2026",
        location: "The Binge Town (Garnet Room), Ahmedabad",
        venueContext: "Room 5 of 5 at The Binge Town",
        cameraGear: "Standard Prime System",
        lighting: "Dual-Tone Emerald & Warm Amber Glow",
        role: "Shift In-Charge & Photographer",
        aspect: "square",
        story: "Garnet combines earthy green hues with warm amber accents, creating a natural complementary color palette that feels organic and calming.",
        technique: "Careful framing of diagonal room corners to create visual depth in a compact private theatre space.",
        takeaway: "Complementary colors create visual harmony without needing complex digital manipulation.",
        gallery: [
            {
                url: "assets/garnet_room.png",
                caption: "The Garnet Room - Emerald Green & Amber Dual-Tone",
                tag: "Binge Town Themed Room"
            }
        ]
    },
    {
        id: "binge-town-decor",
        category: "decor",
        categoryLabel: "Event Decor & Details",
        title: "The Binge Town // Celebration Decor & Milestone Setups",
        shortDesc: "Visual documentation of customized celebration decors, balloon arches, fairy lights, and cake table arrangements.",
        coverImage: "assets/binge_town_1.png",
        date: "2025 - 2026",
        location: "The Binge Town, Ahmedabad",
        venueContext: "Celebration Decor at The Binge Town",
        cameraGear: "Normal Optics & Pro Mobile",
        lighting: "Fairy Lights & Themed Spotlights",
        role: "Shift In-Charge & Photographer",
        aspect: "wide",
        story: "Before guests enter the theater, every celebration room is prepared with bespoke decor—metallic foil balloons, LED signage, and custom party themes. Capturing these details ensures clients have keepsakes of every part of their event.",
        technique: "Shot at shallow depth of field to isolate celebration accents like cake stands and ribbons against soft bokeh room lights.",
        takeaway: "Event details tell the complete story of a celebration.",
        gallery: [
            {
                url: "assets/binge_town_1.png",
                caption: "Curated celebration details and balloon setup",
                tag: "Decor Setup"
            }
        ]
    },
    {
        id: "personal-portrait-practice",
        category: "studies",
        categoryLabel: "Self-Initiated Study",
        title: "Independent Practice // Directional Light & Shadow Studies",
        shortDesc: "Self-initiated lighting practice exploring Rembrandt shadows, directional falloff, and natural contrast. (Non-client personal learning).",
        coverImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
        date: "2026",
        location: "Personal Practice & Studio Studies",
        venueContext: "Independent Learning (Non-Client)",
        cameraGear: "85mm Portrait Optics",
        lighting: "Single Key Light with Dark Negative Fill",
        role: "Self-Directed Student",
        aspect: "tall",
        story: "This series represents independent self-practice outside of Binge Town shifts. As an emerging photographer, I dedicate free time to studying how directional light sculpts human bone structure and how negative fill creates cinematic weight.",
        technique: "Feathered directional lighting to keep light focused strictly on the face, allowing backgrounds to melt into velvety darkness.",
        takeaway: "Continuous self-study is how a 6-month photographer steadily builds foundational mastery.",
        gallery: [
            {
                url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
                caption: "Directional rim light and texture study",
                tag: "Personal Study"
            },
            {
                url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
                caption: "Rembrandt triangle practice",
                tag: "Personal Study"
            }
        ]
    }
];

// Verified Client Testimonials (Real Google Maps reviews from The Binge Town shifts)
const clientReviews = [
    {
        name: "Bhavin Solanki",
        avatar: "B",
        avatarBg: "#2d5a27",
        date: "Verified Google Review",
        stars: 5,
        service: "Event Shoot at The Binge Town",
        text: "Great service, good for small party gathering, great work from parth iphone shoot. Treated nicely.",
        link: "https://maps.app.goo.gl/ME1vQ2TQvTk24hHF6",
        badge: "The Binge Town Client",
        image: null
    },
    {
        name: "Monali Talesara",
        avatar: "M",
        avatarBg: "#8c531b",
        date: "Verified Google Review",
        stars: 5,
        service: "Birthday Celebration at The Binge Town",
        text: "The best experience for party in Ahmedabad. Parth and Dixit provide us the best service for birthday celebration at best rates",
        link: "https://maps.app.goo.gl/ef4VjViyJVAFwypBA",
        badge: "The Binge Town Client",
        image: "assets/binge_town_3.png"
    },
    {
        name: "Verified Customer",
        avatar: "G",
        avatarBg: "#1e3a5f",
        date: "Verified Google Review",
        stars: 5,
        service: "Private Theater Experience at The Binge Town",
        text: "Nice place n a very good experience",
        link: "https://maps.app.goo.gl/aphrJqEUNWoEB5SA8",
        badge: "The Binge Town Client",
        image: "assets/binge_town_1.png"
    }
];

// Documented Learning & Photography Growth Experiments ("The Learning Frame")
const learningExperiments = [
    {
        id: "exp-01",
        number: "FRAME // 01",
        title: "Taming Multi-Color LED Bleed in Dark Theatres",
        category: "Lighting Science at The Binge Town",
        status: "Completed & Documented",
        summary: "In The Binge Town's private party rooms (Noir, Ruby, Topaz), neon blues and high-intensity reds frequently blowout skin tones on camera. I experimented with custom Kelvin balance (3000K-3400K) and negative exposure bias (-0.7 EV) to retain organic skin tones while letting party neons pop cleanly.",
        keyLearnings: [
            "Expose strictly for face highlights, not background neon",
            "Use selective HSL desaturation on the dominant ambient color to preserve facial bone structure",
            "Diffuse harsh LED reflections with slight off-axis framing"
        ],
        beforeAfter: {
            title: "Color Contrast & Skin Tone Protection",
            note: "Testing dynamic range preservation against vibrant room neons",
            beforeImage: "assets/noir_room.png",
            afterImage: "assets/binge_town_1.png"
        }
    },
    {
        id: "exp-02",
        number: "FRAME // 02",
        title: "Anticipating Candid Emotion vs. Staged Posing",
        category: "Celebration Direction at The Binge Town",
        status: "Active Practice",
        summary: "Guests in celebration theaters often freeze when a camera points directly at them. I developed an observation technique: shooting through room elements (door frames, decorative balloons, soft bokeh foregrounds) while engaging in light conversation.",
        keyLearnings: [
            "Keep the camera at chest level to reduce subject intimidation",
            "Continuous burst shooting during the immediate 2 seconds AFTER someone laughs",
            "Foreground framing elements create immersive third-person depth"
        ],
        beforeAfter: {
            title: "Natural Moments Over Rigid Posing",
            note: "Capturing authentic celebration setup and decor details",
            beforeImage: "assets/binge_town_1.png",
            afterImage: "assets/binge_town_2.png"
        }
    },
    {
        id: "exp-03",
        number: "FRAME // 03",
        title: "Rembrandt Lighting & Single-Light Portraiture",
        category: "Independent Study",
        status: "Ongoing Study",
        summary: "Outside of shift work, studying the classic Rembrandt triangle under the subject's shadowed eye. Learning how softbox distance dictates shadow feathering and how dark negative fill adds dramatic weight.",
        keyLearnings: [
            "Light source size relative to subject determines shadow softness",
            "Black card on the shadow side increases dramatic contrast",
            "Catchlights at 10 or 2 o'clock position bring portraits alive"
        ],
        beforeAfter: {
            title: "Directional Shadow Sculpting",
            note: "Controlled light falloff studies",
            beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
            afterImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
        }
    }
];

// AI Photography Mentor Presets & Logic
const aiMentorPresets = {
    scenarios: [
        {
            id: "low-light-theatre",
            title: "Low-Light Private Theatre / Party (e.g. Binge Town)",
            description: "Dark room, vibrant colored LEDs, moving subjects, celebratory cake-cutting.",
            recommendations: {
                aperture: "f/1.4 - f/2.0 (Wide open for maximum light gathering)",
                shutter: "1/160s to 1/250s (Prevent motion blur during movement)",
                iso: "ISO 1600 - 3200 (Embrace clean digital grain over blurry shots)",
                metering: "Spot Metering on subject's forehead or cheek",
                compositionTip: "Use room neons as background rim lights (hair light) to separate subject from the dark wall.",
                challengePrompt: "Capture the exact moment sparklers reflect in the guest's eyes without washing out their face."
            }
        },
        {
            id: "cinematic-portrait",
            title: "Moody Cinematic Portrait",
            description: "Single light source, emotional expression, high shadow contrast.",
            recommendations: {
                aperture: "f/1.8 - f/2.8 (Crisp eye focus with smooth background falloff)",
                shutter: "1/125s - 1/200s",
                iso: "ISO 100 - 400 (Cleanest possible shadow gradations)",
                metering: "Center-Weighted or Spot on key eye",
                compositionTip: "Position the key light at a 45-degree angle. Look for the triangle of light on the shadow cheek.",
                challengePrompt: "Shoot a portrait where 60% of the face is in shadow, but the lit eye conveys intense emotion."
            }
        },
        {
            id: "interior-spatial",
            title: "Themed Theater Room / Interior Spatial",
            description: "Architectural lines, room lighting, wide angles, static scene.",
            recommendations: {
                aperture: "f/5.6 - f/8.0 (Corner-to-corner sharpness and depth of field)",
                shutter: "1/30s on tripod or stabilized camera",
                iso: "ISO 100 - 400",
                metering: "Matrix / Evaluative Metering with exposure compensation",
                compositionTip: "Keep vertical lines strictly parallel to prevent optical keystoning distortion.",
                challengePrompt: "Photograph a room using leading corner lines to make a compact space look expansive and welcoming."
            }
        },
        {
            id: "event-candid",
            title: "High-Energy Event & Candids",
            description: "Group gatherings, dynamic movement, unpredictable light changes.",
            recommendations: {
                aperture: "f/2.8 (Balance light intake with enough depth of field for 2+ people)",
                shutter: "1/200s - 1/320s (Freeze spontaneous laughter and gestures)",
                iso: "Auto ISO (with cap at 6400)",
                metering: "Multi-Zone Evaluative",
                compositionTip: "Frame subjects using environmental layers—shoot over a shoulder or through decor.",
                challengePrompt: "Take 10 photos without asking anyone to smile; capture 3 genuine unposed emotions."
            }
        }
    ],
    technicalGuides: [
        {
            title: "Exposure Triangle in Dark Venues",
            summary: "Never sacrifice shutter speed for lower ISO if subjects are laughing or moving. Clean noise in Lightroom is fixable; motion blur on an emotional expression is lost forever."
        },
        {
            title: "The Golden Rule of Ambient Neon",
            summary: "LED and neon colors clip digital sensors rapidly. Underexpose the global frame by 2/3 stop (-0.7 EV) and selectively brighten subject skin in post-production."
        },
        {
            title: "Framing with Emotional Depth",
            summary: "Include an out-of-focus foreground element (glass, balloon edge, blurred shoulder). This draws the viewer directly into the scene as an active participant rather than an outside observer."
        }
    ]
};

// Global export for vanilla scripts
if (typeof window !== 'undefined') {
    window.photographyData = photographyData;
    window.clientReviews = clientReviews;
    window.learningExperiments = learningExperiments;
    window.aiMentorPresets = aiMentorPresets;
    // Compatibility alias for project detail routing
    window.projectsData = photographyData.map(p => ({
        id: p.id,
        category: p.category,
        title: p.title,
        shortDesc: p.shortDesc,
        badge: p.categoryLabel,
        badgeIcon: "camera",
        videoUrl: "",
        imageUrl: p.coverImage,
        tech: [p.cameraGear, p.lighting],
        client: p.location,
        date: p.date,
        role: p.role,
        duration: "Photography Series",
        challenge: p.story,
        process: p.technique,
        outcome: p.takeaway,
        gallery: p.gallery.map(g => typeof g === 'string' ? g : g.url),
        galleryItems: p.gallery
    }));
}
