const IMG = "/elanImage/home";
const ABOUT_IMG = "/elanImage/about";

export const homeData = {
  brand: {
    name: "Elan Group",
    tagline: "Building the Future",
  },
  hero: {
    title: "ELAN WORLD",
    cta: "Discover More",
    ctaHref: "/about",
    video: `${IMG}/hero-desktop.mp4`,
    videoMobile: `${IMG}/hero-mobile.mp4`,
    poster: `${IMG}/hero-poster.jpg`,
  },
  about: {
    eyebrow: "About Elan Group",
    title:
      "Elan Group Redefines Luxury In The World Of Real Estate With The Most Exclusive Residential, Commercial & Hospitality Projects.",
    body: "Featuring Flawless Designs, A High Level Of Detailing, And Elegant Architecture, Each Project Is A Marvel In Itself - The Most Luxurious Experiences Await You When You Choose Elan Properties.",
    image: `${IMG}/about-elan.jpg`,
    services: [
      {
        title: "Residential",
        image: `${IMG}/icons/residential.png`,
        href: "/projects",
      },
      {
        title: "Commercial",
        image: `${IMG}/icons/commercial.png`,
        href: "/projects",
      },
      {
        title: "Hospitality",
        image: `${IMG}/icons/hospitality.png`,
        href: "/projects",
      },
    ],
  },
  decade: {
    eyebrow: "Over a Decade in Real Estate",
    title: "A Decade of Success",
    image: `${IMG}/decade-of-success.jpg`,
    videoUrl:
      "https://www.youtube.com/embed/umgQvzdaDcM?si=-JMWSyOyEp5mMFrQ&autoplay=1&mute=1",
    quote:
      "Elan Group Epitomizes Unrivaled Luxury, Timeless Elegance and Trailblazing Innovation, Revolutionizing the Realm of Real Estate.",
    acesImage: `${IMG}/decade-aces.jpg`,
  },
  stats: [
    { value: "7000+", label: "Happy Customers" },
    { value: "15 Million Sq.ft. +", label: "Under Development" },
    { value: "₹15,000 Crore +", label: "Worth Planned Investment" },
  ],
  highlights: [
    {
      title: "Elan The Emperor - The Only Project of Dwarka Expressway on the Global Map",
      body: "Elan The Emperor is the Most Sought-After Residential Address Right in Gurugram's Epicentre - Dwarka Expressway, Located in Sector 106. Globally-Recognized Consultants are Creating this Marvel.",
      image: `${IMG}/featured/emperor.jpg`,
      href: "/projects",
    },
    {
      title: "Elan Imperial - 1st Luxury Mall of New Gurugram",
      body: "A trailblazing commercial masterpiece with one-of-a-kind concept- Elan Imperial rises in the bustling heart of Gurugram, exuding unmatched elegance with groundbreaking innovation at its core. It effortlessly merges high-end retail, a plush 5-star hotel, dining, and entertainment, into an unparalleled fusion of extravagant experiences.",
      image: `${IMG}/featured/imperial.jpg`,
      href: "/projects",
      videoUrl:
        "https://www.youtube.com/embed/wuuJdEuBA7Y?si=9cBGp_dQ-08ZEQq7&autoplay=1&mute=1",
    },
    {
      title: "Elan The Presidential - A New Definition of Luxury Living",
      body: "Elan the Presidential will be one of the most ambitious and grandest projects in the history of residential concepts. These are not just homes, but a celebration of Elan’s revolutionary vision. With a commanding presence on Dwarka Expressway, these residences beckon you to experience unparalleled luxury and sophistication.",
      image: `${IMG}/featured/presidential.jpg`,
      href: "/projects",
      video: `${IMG}/presidential.mp4`,
    },
  ],
  locations: {
    eyebrow: "It's easy to reach no matter where you are",
    title: "Project Location",
    map: `${IMG}/locations/map.webp`,
    items: [
      {
        name: "Elan The Presidential",
        address: "Sector 106, Gurugram",
        image: `${IMG}/locations/hp-location-tab-icon-presidential.webp`,
        href: "/projects",
        cta: "Discover More",
        mapsUrl:
          "https://www.google.com/maps/place/Elan+The+Presidential+106/@28.5019993,76.986855,15z",
        top: "13.6%",
        left: "40.59%",
      },
      {
        name: "Elan The Mark",
        address: "Sector 106, Gurugram",
        image: `${IMG}/locations/hp-location-tab-icon-mark.webp`,
        href: "/contact",
        cta: "Contact Us",
        mapsUrl: "https://maps.app.goo.gl/56codLWyAN2EysbB7",
        top: "13.2%",
        left: "53.2%",
      },
      {
        name: "Elan NH8",
        address: "Near Aerocity, Delhi",
        image: `${IMG}/locations/hp-location-tab-icon-coming.webp`,
        href: "/contact",
        cta: "Contact Us",
        mapsUrl: "https://maps.app.goo.gl/56codLWyAN2EysbB7",
        top: "20.6%",
        right: "26.3%",
      },
      {
        name: "Elan Miracle",
        address: "Sector 84, Gurugram",
        image: `${IMG}/locations/hp-location-tab-icon-miracle.webp`,
        href: "/projects",
        cta: "Discover More",
        mapsUrl:
          "https://www.google.com/maps/place/Elan+Miracle/@28.4161332,76.9605846,17z",
        top: "29%",
        left: "18%",
      },
      {
        name: "Elan Imperial",
        address: "Sector 82, Gurugram",
        image: `${IMG}/locations/map-icon.png`,
        href: "/projects",
        cta: "Discover More",
        mapsUrl: "https://maps.app.goo.gl/NNdTDSrxLZgnGtZh6",
        top: "32.6%",
        left: "5.6%",
      },
      {
        name: "Elan Paradise",
        address: "Sector 50, Gurugram",
        image: `${IMG}/locations/paradise-wothout-border.webp`,
        href: "/projects",
        cta: "Discover More",
        mapsUrl:
          "https://www.google.com/maps/place/Elan+Paradise+Nirvana+Country/@28.4176334,77.05",
        top: "42.5%",
        right: "43.8%",
      },
      {
        name: "Elan Mercado",
        address: "Sector 80, Gurugram",
        image: `${IMG}/locations/hp-location-tab-icon-mercado.webp`,
        href: "/projects",
        cta: "Discover More",
        mapsUrl:
          "https://www.google.com/maps/place/Elan+Mercado/@28.3765524,76.9571223,17z",
        top: "47.35%",
        left: "7.15%",
      },
      {
        name: "Elan Epic",
        address: "Sector 70, Gurugram",
        image: `${IMG}/locations/hp-location-tab-icon-epic.webp`,
        href: "/projects",
        cta: "Discover More",
        mapsUrl:
          "https://www.google.com/maps/place/Elan+Epic/@28.3923187,77.0304838,17z",
        top: "70.25%",
        left: "33.67%",
      },
      {
        name: "Elan Empire",
        address: "Sector 66, Gurugram",
        image: `${IMG}/locations/empire-without-border.webp`,
        href: "/projects",
        cta: "Discover More",
        mapsUrl:
          "https://www.google.com/maps/place/Elan+Empire/@28.4001963,77.0596047,17z",
        top: "64.85%",
        right: "43.75%",
      },
      {
        name: "Elan Town Centre",
        address: "Sector 67, Gurugram",
        image: `${IMG}/locations/town-without-border.webp`,
        href: "/projects",
        cta: "Discover More",
        mapsUrl:
          "https://www.google.com/maps/place/Elan+Town+Centre/@28.384379,77.0510925,17z",
        top: "81.5%",
        left: "42.6%",
      },
      {
        name: "Corporate Office",
        address: "15th Floor, Two Horizon Center, Golf Course Rd, Sector 43, Gurugram",
        image: `${IMG}/locations/corporate-office.webp`,
        href: "/contact",
        cta: "Contact Us",
        mapsUrl: "https://maps.app.goo.gl/FKiF78VfsWj1VGwy9",
        top: "41%",
        right: "32%",
      },
    ],
  },
  awards: {
    eyebrow: "Our Awards",
    title: "Rewards And Accolades For Achieving Excellence",
    items: [
      {
        title: "Developer of the Year - 2025",
        winner: "Elan Group",
        hostedBy: "17th Realty+",
        image: `${ABOUT_IMG}/awards/developer-of-the-year.jpg`,
      },
      {
        title: "Project of the Year - 2025",
        winner: "Elan The Emperor",
        hostedBy: "17th Realty+",
        image: `${ABOUT_IMG}/awards/project-of-the-year.jpg`,
      },
      {
        title: "Digital Campaign of the Year - 2025",
        winner: "Elan The Billionaire Club",
        hostedBy: "17th Realty+",
        image: `${ABOUT_IMG}/awards/digital-campaign.jpg`,
      },
      {
        title: "14th Annual Legal Era Awards - 2025",
        winner: "Elan Group",
        hostedBy: "Indian Legal Awards",
        image: `${ABOUT_IMG}/awards/legal-era.jpg`,
      },
      {
        title: "Young Achiever - 2025",
        winner: "Ravish Kapoor",
        hostedBy: "Times Realty",
        image: `${ABOUT_IMG}/awards/young-achiever.jpg`,
      },
      {
        title: "Integrated Township of the Year - 2025",
        winner: "Elan Sector 106",
        hostedBy: "Times Realty",
        image: `${ABOUT_IMG}/awards/integrated-township.jpg`,
      },
    ],
  },
  associates: {
    eyebrow: "Our Associates",
    title: "To Deliver the Best We Have Onboarded Leading Names in the Industry",
    backgroundVideo: `${IMG}/presidential.mp4`,
    backgroundImage: `${IMG}/featured/presidential.jpg`,
    logos: [
      { src: `${IMG}/associates/benoy.png`, alt: "Benoy" },
      { src: `${IMG}/associates/uha.png`, alt: "UHA" },
      { src: `${IMG}/associates/leighton.png`, alt: "Leighton" },
      { src: `${IMG}/associates/wet.png`, alt: "WET" },
      { src: `${IMG}/associates/cdm.png`, alt: "CD+M" },
      { src: `${IMG}/associates/essentia.png`, alt: "Essentia" },
      { src: `${IMG}/associates/RSP.png`, alt: "RSP" },
      { src: `${IMG}/associates/arcop.png`, alt: "Arcop" },
      { src: `${IMG}/associates/acpl.png`, alt: "ACPL" },
    ],
  },
  faqs: [
    {
      question: "What types of properties does Elan Group offer?",
      answer:
        "Elan Group offers exclusive residential, commercial, and hospitality projects across Gurugram and Delhi NCR — including landmark developments like Elan The Emperor, Elan Imperial, Elan The Presidential, and more.",
    },
    {
      question: "Where are Elan Group's projects located?",
      answer:
        "Our projects are primarily located in prime destinations across Gurugram (Gurgaon), with key addresses on Dwarka Expressway, Golf Course Road corridor, and other high-growth sectors.",
    },
    {
      question: "How can I register my interest in an Elan project?",
      answer:
        "You can register through our Contact page or Enquire Now form. Our team will connect with you to share project details, site visits, and next steps.",
    },
    {
      question: "What makes Elan Group different?",
      answer:
        "Elan Group is known for redefining luxury with flawless design, high detailing, and elegant architecture — delivering iconic residential, commercial, and hospitality experiences since 2013.",
    },
  ],
};
