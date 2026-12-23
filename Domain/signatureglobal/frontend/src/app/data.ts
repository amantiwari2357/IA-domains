import { faBuilding, IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { faLayerGroup, faPlane, faSchool, faShoppingCart, faHospital, faTrain, faTree } from "@fortawesome/free-solid-svg-icons";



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
    { name: "Swimming Pool", image: "/images/amenities/swimming_pool.png" },
    { name: "24x7 Water Supply", image: "/images/amenities/water_supply.png" },
    { name: "Gym", image: "/images/amenities/gym.png" },
    { name: "Jogging Track", image: "/images/amenities/jogging_track.png" },
    { name: "Clubhouse", image: "/images/amenities/clubhouse.png" },  
    { name: "Lift", image: "/images/amenities/lift.png" },
    { name: "CCTV & Security", image: "/images/amenities/cctv.png" },
    { name: "Parking", image: "/images/amenities/parking.png" },
    { name: "Garden / Park", image: "/images/amenities/garden.png" },
    { name: "Kids Area", image: "/images/amenities/kids_area.png" },
    { name: "Fire Safety System", image: "/images/amenities/fire_alarm.png" },
    { name: "Senior citizen zone", image: "/images/amenities/senior_citizen_zone.png" },
    { name: "Sports", image: "/images/amenities/sports.png" },
    { name: "Indoor Games", image: "/images/amenities/indoor_games.png" },
    { name: "Football ground", image: "/images/amenities/football_ground.png" },
    { name: "Badminton", image: "/images/amenities/badminton.png" },
    { name: "Barbeque", image: "/images/amenities/barbeque.png" },
    { name: "Amphitheatre", image: "/images/amenities/amphitheatre.png" },
    { name: "Spa Sauna", image: "/images/amenities/spa_sauna.png" },
    { name: "Multipurpose Hall", image: "/images/amenities/multipurpose_hall.png" }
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
