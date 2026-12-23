import { faBuilding, IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { faLayerGroup, faPlane, faSchool, faShoppingCart, faHospital, faTrain, faTree } from "@fortawesome/free-solid-svg-icons";
// import SwimmingPool from "@assets/amenities/swimming_pool.png";
// import WaterSupply from "@assets/amenities/water_supply.png";
// import Gym from "@assets/amenities/gym.png";
// import JoggingTrack from "@assets/amenities/jogging_track.png";
// import Clubhouse from "@assets/amenities/clubhouse.png";
// import Lift from "@assets/amenities/lift.png";
// import CCTVSecurity from "@assets/amenities/cctv.png";
// import Parking from "@assets/amenities/parking.png";
// import GardenPark from "@assets/amenities/garden.png";
// import ChildrensPlayArea from "@assets/amenities/kids_area.png";
// import FireSafetySystem from "@assets/amenities/fire_alarm.png";
// import SeniorCitizenZone from "@assets/amenities/senior_citizen_zone.png";
// import Sports from "@assets/amenities/sports.png";
// import IndoorGames from "@assets/amenities/indoor_games.png";
// import FootballGround from "@assets/amenities/football_ground.png";
// import Badminton from "@assets/amenities/badminton.png";
// import Barbeque from "@assets/amenities/barbeque.png";
// import Amphitheatre from "@assets/amenities/amphitheatre.png";
// import SpaSauna from "@assets/amenities/spa_sauna.png";
// import MultipurposeHall from "@assets/amenities/multipurpose_hall.png";


export const TABS: { label: string; value: string; icon: IconDefinition }[] = [
    { label: "Residential", value: 'residential', icon: faBuilding },
    { label: "Commercial", value: 'commercial', icon: faBuilding },
    { label: "Plots/Land", value: 'land', icon: faBuilding },
    { label: "Industrial", value: 'industrial', icon: faBuilding },
];

export const faqData = [
    {
        question: "What is property listing?",
        answer: "A property listing is a detailed advertisement of a property available for sale or rent. It includes essential information such as location, price, and features. Listings help buyers and renters find suitable properties quickly."
    },
    {
        question: "How to post property?",
        answer: "To post a property, simply create an account on our website. Once logged in, fill out the property details and submit your listing for review. Your property will be live shortly after approval."
    },
    {
        question: "What are investment hotspots?",
        answer: "Investment hotspots are areas with high potential for property value appreciation. These locations often feature growing infrastructure, amenities, and demand. Our tools can help you identify these lucrative opportunities."
    },
    {
        question: "What is EMI Calculator?",
        answer: "An EMI Calculator helps you estimate your monthly mortgage payments based on loan amount, interest rate, and tenure. This tool is essential for budgeting your property purchase. Use it to plan your finances effectively."
    },
    {
        question: "How to research insights?",
        answer: "You can research insights by accessing our comprehensive market analysis tools. These tools provide data on trends, pricing, and neighborhood statistics. Stay informed to make better property decisions."
    }
]

export const amenitiesIcons = [
    {
        name: "Swimming Pool",
        // image: SwimmingPool,
    },
    {
        name: "24x7 Water Supply",
        // image: WaterSupply,
    },
    {
        name: "Gym",
        // image: Gym,
    },
    {
        name: "Jogging Track",
        // image: JoggingTrack,
    },
    {
        name: "Clubhouse",
        // image: Clubhouse,
    },
    {
        name: "Lift",
        // image: Lift,
    },
    {
        name: "CCTV & Security",
        // image: CCTVSecurity,
    },
    {
        name: "Parking",
        // image: Parking,
    },
    {
        name: "Garden / Park",
        // image: GardenPark,
    },
    {
        name: "Kids Area",
        // image: ChildrensPlayArea,
    },
    {
        name: "Fire Safety System",
        // image: FireSafetySystem,
    },
    {
        name: "Senior citizen zone",
        // image: SeniorCitizenZone,
    },
    {
        name: "Sports",
        // image: Sports,
    },
    {
        name: "Indoor Games",
        // image: IndoorGames,
    },
    {
        name: "Football ground",
        // image: FootballGround,
    },
    {
        name: "Badminton",
        // image: Badminton,
    },
    {
        name: "Barbeque",
        // image: Barbeque,
    },
    {
        name: "Amphitheatre",
        // image: Amphitheatre,
    },
    {
        name: "Spa Sauna",
        // image: SpaSauna,
    },
    {
        name: "Multipurpose Hall",
        // image: MultipurposeHall,
    }
  ];

export const agents = {
    name: "M3M LIMITED",
    image: "https://res.cloudinary.com/demfcfpva/image/upload/v1767958429/trending-card_wtrmi9.webp",
    phone: "8059912000",
    email: "info@m3mindia.properties",
    address: "41st Floor, Tower-1, M3M International Financial Center, Sector-66, Golf Course Road (Extn.), Gurugram-122101, Haryana",
    city: "Gurugram",
    state: "Haryana",
    zip: "122101",
    country: "India",
    pincode: "122101",
}

export const locationsPills = [
  {
    title: "All",
    icon: faLayerGroup,
    placeCategory: "point_of_interest",
  },
  { title: "Schools", icon: faSchool, placeCategory: "school" },
  { title: "Hospitals", icon: faHospital, placeCategory: "hospital" },
  { title: "Parks", icon: faTree, placeCategory: "park" },
  {
    title: "Shopping",
    icon: faShoppingCart,
    placeCategory: "shopping_mall",
  },
  { title: "Airport", icon: faPlane, placeCategory: "airport" },
  {
    title: "Railway Station",
    icon: faTrain,
    placeCategory: "train_station",
  },
] as const;
