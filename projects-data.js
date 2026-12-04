/**
 * Parth Damor — Real Photography & Celebration Reels Data
 * 100% real shoots from The Binge Town, Ahmedabad (no stock photos, no AI room renders).
 */

const shootsData = [
    {
        id: "birthday-proposal-19",
        category: "couples",
        categoryLabel: "Couples & proposals",
        title: "19th birthday ring proposal",
        occasion: "Proposal & birthday",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-01-proposal.jpg",
        reel: "assets/reels/reel-01-proposal.mp4",
        duration: "0:15 reel",
        shotOn: "iPhone",
        note: "Captured the kneel-down ring moment under warm birthday lights without interrupting the surprise.",
        featured: true
    },
    {
        id: "anniversary-embrace",
        category: "couples",
        categoryLabel: "Couples & proposals",
        title: "Anniversary celebration",
        occasion: "Couple milestone",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-02-anniversary.jpg",
        reel: "assets/reels/reel-02-anniversary.mp4",
        duration: "0:15 reel",
        shotOn: "iPhone",
        note: "Warm low-light candid frames between floral decor and backlit signage.",
        featured: true
    },
    {
        id: "cake-couple-love",
        category: "couples",
        categoryLabel: "Couples & proposals",
        title: "Red velvet cake celebration",
        occasion: "Couple celebration",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-03-cake-couple.jpg",
        reel: "assets/reels/reel-03-cake-couple.mp4",
        duration: "0:15 reel",
        shotOn: "iPhone",
        note: "Natural reaction during cake cutting under warm red and gold backdrops.",
        featured: true
    },
    {
        id: "birthday-hug-23",
        category: "birthdays",
        categoryLabel: "Birthdays",
        title: "23rd birthday surprise hug",
        occasion: "Birthday surprise",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-04-birthday-hug.jpg",
        reel: "assets/reels/reel-04-birthday-hug.mp4",
        duration: "0:15 reel",
        shotOn: "iPhone",
        note: "Unposed embrace caught immediately after the cake cutting.",
        featured: true
    },
    {
        id: "sparkler-cake-entry",
        category: "birthdays",
        categoryLabel: "Birthdays",
        title: "Blindfold surprise & sparkler cake",
        occasion: "Birthday surprise",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-05-sparkler.jpg",
        reel: "assets/reels/reel-05-sparkler.mp4",
        duration: "0:15 reel",
        shotOn: "iPhone",
        note: "Balanced bright sparkler highlights with clear facial exposure in a dark room.",
        featured: true
    },
    {
        id: "birthday-cake-cut",
        category: "birthdays",
        categoryLabel: "Birthdays",
        title: "Gold & black birthday celebration",
        occasion: "Birthday shoot",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-06-cake-cut.jpg",
        reel: "assets/reels/reel-06-cake-cut.mp4",
        duration: "0:15 reel",
        shotOn: "iPhone",
        note: "Clean composition balancing overhead chandelier light and neon lettering.",
        featured: true
    },
    {
        id: "anniv-ritu-riku",
        category: "couples",
        categoryLabel: "Couples & proposals",
        title: "Ritu & Riku anniversary shoot",
        occasion: "Anniversary",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-07-anniv-cake.jpg",
        reel: "",
        duration: "Photo still",
        shotOn: "iPhone",
        note: "Candid cake moment framed against pampas grass and warm fairy lights.",
        featured: false
    },
    {
        id: "family-42-milestone",
        category: "family",
        categoryLabel: "Family",
        title: "42nd birthday family celebration",
        occasion: "Family milestone",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-08-family-42.jpg",
        reel: "",
        duration: "Photo still",
        shotOn: "DSLR & iPhone",
        note: "Group frame during sparkler candle lighting with balanced skin tones.",
        featured: false
    },
    {
        id: "bubbles-proposal-27",
        category: "couples",
        categoryLabel: "Couples & proposals",
        title: "27th birthday & bubble entry",
        occasion: "Birthday proposal",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-09-bubbles-dance.jpg",
        reel: "",
        duration: "Photo still",
        shotOn: "iPhone",
        note: "Captured mid-motion amidst floating bubbles and warm floor lighting.",
        featured: false
    },
    {
        id: "mother-daughter-birthday",
        category: "family",
        categoryLabel: "Family",
        title: "Mother & daughter cake moment",
        occasion: "Family birthday",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-10-mother-daughter.jpg",
        reel: "",
        duration: "Photo still",
        shotOn: "DSLR & iPhone",
        note: "Natural family interaction framed cleanly around floral table decor.",
        featured: false
    },
    {
        id: "birthday-tiara-moment",
        category: "birthdays",
        categoryLabel: "Birthdays",
        title: "Birthday tiara surprise",
        occasion: "Birthday celebration",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-11-crown.jpg",
        reel: "",
        duration: "Photo still",
        shotOn: "iPhone",
        note: "Side-profile silhouette lit softly by the backdrop Happy Birthday neon.",
        featured: false
    },
    {
        id: "arch-birthday-hug",
        category: "birthdays",
        categoryLabel: "Birthdays",
        title: "Floral arch celebration hug",
        occasion: "Birthday surprise",
        location: "The Binge Town, Ahmedabad",
        image: "assets/shoots/shoot-12-hug-arch.jpg",
        reel: "",
        duration: "Photo still",
        shotOn: "iPhone",
        note: "Genuine emotion captured over the shoulder with foreground table accents.",
        featured: false
    }
];

// Verified Google Maps reviews (exact original wording)
const clientReviews = [
    {
        name: "Bhavin Solanki",
        context: "Party gathering · Google Review",
        text: "Great service, good for small party gathering, great work from parth iphone shoot. Treated nicely.",
        link: "https://maps.app.goo.gl/ME1vQ2TQvTk24hHF6"
    },
    {
        name: "Monali Talesara",
        context: "Birthday celebration · Google Review",
        text: "The best experience for party in Ahmedabad. Parth and Dixit provide us the best service for birthday celebration at best rates",
        link: "https://maps.app.goo.gl/ef4VjViyJVAFwypBA"
    },
    {
        name: "Verified Guest",
        context: "Private screening · Google Review",
        text: "Nice place n a very good experience",
        link: "https://maps.app.goo.gl/aphrJqEUNWoEB5SA8"
    }
];

if (typeof window !== 'undefined') {
    window.shootsData = shootsData;
    window.clientReviews = clientReviews;
}
