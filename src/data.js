let cardDetials = [
    {
        ImgSrc:'https://cms-images.udemycdn.com/96883mtakkm8/9Gj6y7OdRKhBmHkgJ9lWV/4589dcd6feb8009798924f70f515b731/generative-ai.png',
        Des:"Generative AI"
    },
    {
        ImgSrc:'https://cms-images.udemycdn.com/96883mtakkm8/9Gj6y7OdRKhBmHkgJ9lWV/4589dcd6feb8009798924f70f515b731/generative-ai.png',
        Des:"Generative AI"
    }
];

let hotelCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    title: "Ocean View Resort",
    description: "Sea-facing luxury stay",
    location: "Goa",
    pricePerNight: 6500,
    rating: 4.6,
    amenities: ["Pool", "WiFi", "Beach View"]
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    title: "Mountain Inn",
    description: "Peaceful stay in the hills",
    location: "Manali",
    pricePerNight: 4200,
    rating: 4.4,
    amenities: ["Heater", "Balcony", "WiFi"]
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    title: "City Palace Hotel",
    description: "Premium rooms in city center",
    location: "Bangalore",
    pricePerNight: 5800,
    rating: 4.5,
    amenities: ["Gym", "Parking", "Restaurant"]
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    title: "Royal Heritage",
    description: "Traditional luxury experience",
    location: "Jaipur",
    pricePerNight: 7200,
    rating: 4.7,
    amenities: ["Spa", "Pool", "Heritage View"]
  }
]; 

let foodCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    title: "Cheese Pizza",
    description: "Loaded with extra cheese",
    category: "Italian",
    price: 299,
    rating: 4.5,
    isVeg: true
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    title: "Veg Burger",
    description: "Crispy patty with veggies",
    category: "Fast Food",
    price: 179,
    rating: 4.3,
    isVeg: true
  },
  {
    id: 3,
    imgSrc: "https://www.recipesaresimple.com/wp-content/uploads/2018/06/Kozhikodan-Biriyani-youtube.jpeg",
    title: "Chicken Biryani",
    description: "Spicy and flavorful",
    category: "Indian",
    price: 349,
    rating: 4.7,
    isVeg: false
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    title: "Pasta",
    description: "Creamy white sauce pasta",
    category: "Italian",
    price: 259,
    rating: 4.4,
    isVeg: true
  }
]; 

let productCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    title: "Smartphone",
    description: "128GB | 5G | AMOLED",
    brand: "Samsung",
    price: 28999,
    rating: 4.6,
    inStock: true
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    title: "Laptop",
    description: "16GB RAM | SSD",
    brand: "Dell",
    price: 68999,
    rating: 4.5,
    inStock: false
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones",
    description: "Noise Cancelling",
    brand: "Sony",
    price: 12999,
    rating: 4.4,
    inStock: true
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Smart Watch",
    description: "Fitness & Health Tracking",
    brand: "Apple",
    price: 41999,
    rating: 4.7,
    inStock: true
  }
]; 

let movieCards = [
  {
    id: 1,
    imgSrc: "https://m.media-amazon.com/images/I/71DwIcSgFcS._SL1500_.jpg",
    title: "Inception",
    description: "Mind-bending sci-fi",
    genre: ["Sci-Fi", "Thriller"],
    releaseYear: 2010,
    rating: 8.8,
    duration: "2h 28m"
  },
  {
    id: 2,
    imgSrc: "https://cdn.marvel.com/content/2x/avengersendgame_lob_crd_05_0.jpg",
    title: "Avengers",
    description: "Superhero action",
    genre: ["Action", "Fantasy"],
    releaseYear: 2012,
    rating: 8.0,
    duration: "2h 23m"
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
    title: "Interstellar",
    description: "Space exploration drama",
    genre: ["Sci-Fi", "Drama"],
    releaseYear: 2014,
    rating: 8.6,
    duration: "2h 49m"
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
    title: "Joker",
    description: "Psychological thriller",
    genre: ["Crime", "Drama"],
    releaseYear: 2019,
    rating: 8.5,
    duration: "2h 2m"
  }
];
let courseCards = [
  {
    id: 1,
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    title: "Full Stack Web Development",
    instructor: "John Doe",
    duration: "6 Months",
    level: "Beginner to Advanced",
    price: 14999,
    rating: 4.6
  },
  {
    id: 2,
    thumbnail: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
    title: "Python for Data Science",
    instructor: "Sarah Smith",
    duration: "4 Months",
    level: "Intermediate",
    price: 9999,
    rating: 4.5
  },
  {
    id: 3,
    thumbnail: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    title: "React JS Bootcamp",
    instructor: "Alex Brown",
    duration: "8 Weeks",
    level: "Beginner",
    price: 5999,
    rating: 4.4
  },
  {
    id: 4,
    thumbnail: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
    title: "Machine Learning Basics",
    instructor: "Dr. Kumar",
    duration: "3 Months",
    level: "Intermediate",
    price: 12999,
    rating: 4.7
  }
];
let jobCards = [
  {
    id: 1,
    companyLogo: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    role: "Python Developer",
    company: "TechNova",
    location: "Hyderabad",
    experience: "Fresher",
    salary: "3–5 LPA",
    jobType: "Full Time"
  },
  {
    id: 2,
    companyLogo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    role: "Frontend Developer",
    company: "WebSpark",
    location: "Bangalore",
    experience: "0–1 Year",
    salary: "4–6 LPA",
    jobType: "Hybrid"
  },
  {
    id: 3,
    companyLogo: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    role: "Data Analyst",
    company: "DataWave",
    location: "Remote",
    experience: "Fresher",
    salary: "5–7 LPA",
    jobType: "Work From Home"
  },
  {
    id: 4,
    companyLogo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
    role: "Java Developer",
    company: "CodeCraft",
    location: "Chennai",
    experience: "1–2 Years",
    salary: "6–8 LPA",
    jobType: "Full Time"
  },
  {
    id: 5,
    companyLogo: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    role: "UI Developer",
    company: "DesignHub",
    location: "Pune",
    experience: "Fresher",
    salary: "3–4 LPA",
    jobType: "Internship"
  }
];
let musicCards = [
  {
    id: 1,
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
    song: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: "3:20",
    language: "English"
  },
  {
    id: 2,
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
    song: "Shape of You",
    artist: "Ed Sheeran",
    album: "Divide",
    duration: "3:53",
    language: "English"
  },
  {
    id: 3,
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063",
    song: "Samajavaragamana",
    artist: "Sid Sriram",
    album: "Ala Vaikunta Puramuloo",
    duration: "4:38",
    language: "Telugu"
  },
  {
    id: 4,
    cover: "https://images.unsplash.com/photo-1509339022327-1e1e25360a4d",
    song: "Kesariya",
    artist: "Arijit Singh",
    album: "Brahmāstra",
    duration: "4:28",
    language: "Hindi"
  },
  {
    id: 5,
    cover: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
    song: "Believer",
    artist: "Imagine Dragons",
    album: "Evolve",
    duration: "3:24",
    language: "English"
  }
];


export {cardDetials,hotelCards,foodCards,productCards,movieCards,courseCards,jobCards,musicCards}