// --- 1. DATA (Simulates products.js) ---
export const initialProducts = [
  // Realistic Image URLs for Phone (Dark)
  {
    id: 101,
    name: "MackBook Air - M4 Black",
    price: 119990,
    image: "https://m.media-amazon.com/images/I/71CjP9jmqZL._SL1500_.jpg",
    description:
      "The ultimate smartphone experience with a 108MP camera and all-day battery life.",
    category: "Laptop",
  },
  // Realistic Image URLs for Laptop (Silver)
  {
    id: 102,
    name: "MackBook Air - M4 Golden",
    price: 119990,
    image: "https://m.media-amazon.com/images/I/71XIkqkx+KL._SL1500_.jpg",
    description:
      "Powerful and portable, featuring a 14-inch edge-to-edge display and latest CPU.",
    category: "Laptop",
  },
  // Realistic Image URLs for Tablet (with stylus)
  {
    id: 103,
    name: "iphone 17 pro max",
    price: 79990,
    image: "https://m.media-amazon.com/images/I/618vU2qKXQL._SL1500_.jpg",
    description:
      "Vibrant 10-inch display for media consumption and light productivity tasks.",
    category: "Phone",
  },
  // Realistic Image URLs for Camera (Mirrorless)
  {
    id: 401,
    name: "iphone 17 air Silver",
    price: 95490,
    image: "https://m.media-amazon.com/images/I/61SKi94cImL._SL1500_.jpg",
    description:
      "Capture stunning photos and 4K videos with professional-grade performance.",
    category: "Phone",
  },
  // Realistic Image URLs for Phone (Light/Older Model)
  {
    id: 501,
    name: "iphone 17 pro max Gold",
    price: 79990,
    image: "https://m.media-amazon.com/images/I/71JGCn1z1TL._SL1500_.jpg",
    description:
      "An affordable, feature-packed phone with a secure biometric sensor.",
    category: "Phone",
  },
  // Realistic Image URLs for Laptop (Chromebook)
  {
    id: 609,
    name: "HP Pavilion Plus, Intel Core i5-1335U-13th Gen Laptop, (16GB LPDDR5x,512GB SSD),IPS",
    price: 69990,
    image: "https://m.media-amazon.com/images/I/61s8J1vGi0L._SL1500_.jpg",
    description:
      "The ultimate smartphone experience with a 108MP camera and all-day battery life.",
    category: "Laptop",
  },
  {
    id: 601,
    name: "iphone 17 air White",
    price: 95490,
    image: "https://m.media-amazon.com/images/I/61Ce-6B6x+L._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Phone",
  },
  {
    id: 609,
    name: "Sony Alpha ILCE-7RM3A Full-Frame 42.4MP Mirrorless",
    price: 120990,
    image: "https://m.media-amazon.com/images/I/71VnF6UiESL._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Camera",
  },
  {
    id: 602,
    name: "ipad M4 white",
    price: 54990,
    image: "https://m.media-amazon.com/images/I/719uQ7BLfrL._SX679_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Tablet",
  },
  {
    id: 603,
    name: "ipad M4 gold",
    price: 54990,
    image: "https://m.media-amazon.com/images/I/719oEHipgqL._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Tablet",
  },
  {
    id: 604,
    name: "Lenovo Tab 9",
    price: 35990,
    image: "https://m.media-amazon.com/images/I/71PwporL-mL._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Tablet",
  },
  {
    id: 610,
    name: "Sony Alpha ILCE-7M3K Full-Frame 24.2MP Mirrorless Digital SLR Camera",
    price: 120990,
    image: "https://m.media-amazon.com/images/I/71j3bPnm+UL._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Camera",
  },
  {
    id: 605,
    name: "Apple ipad Go Lite",
    price: 35990,
    image:
      "https://m.media-amazon.com/images/I/61kV643xjIL._SL1500_.jpghttps://m.media-amazon.com/images/I/81LskAU5h1L._SX679_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Tablet",
  },
  {
    id: 606,
    name: "Canon E0S - 200",
    price: 60990,
    image: "https://m.media-amazon.com/images/I/81LskAU5h1L._SX679_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Camera",
  },
  {
    id: 607,
    name: "Nikon Mirroless",
    price: 90990,
    image: "https://m.media-amazon.com/images/I/51AbWisvJfL._SX679_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Camera",
  },
  {
    id: 608,
    name: "HP Pavilion x360, 13th Gen Intel Core i5-1335U (16GB DDR4, 512GB SSD) Black",
    price: 69990,
    image: "https://m.media-amazon.com/images/I/618zAXbM4uL._SL1500_.jpg",
    description:
      "The ultimate smartphone experience with a 108MP camera and all-day battery life.",
    category: "Laptop",
  },

  {
    id: 611,
    name: "Samsung Galaxy S25 Ultra",
    price: 129999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    description:
      "Premium smartphone with advanced camera technology and powerful performance.",
    category: "Phone",
  },
  {
    id: 612,
    name: "OnePlus 13 5G",
    price: 69999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800",
    description:
      "Fast and powerful smartphone with a smooth display and long-lasting battery.",
    category: "Phone",
  },
  {
    id: 613,
    name: "Google Pixel 9 Pro",
    price: 99999,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800",
    description:
      "Smartphone featuring advanced photography and intelligent software.",
    category: "Phone",
  },
  {
    id: 614,
    name: "Dell XPS 15 Laptop",
    price: 149990,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    description:
      "Premium laptop designed for productivity, creativity and multitasking.",
    category: "Laptop",
  },
  {
    id: 615,
    name: "ASUS ROG Gaming Laptop",
    price: 139990,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
    description:
      "High-performance gaming laptop with powerful graphics and processing.",
    category: "Laptop",
  },
  {
    id: 616,
    name: "HP Envy x360",
    price: 89990,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
    description:
      "Convertible laptop with a versatile design for work and entertainment.",
    category: "Laptop",
  },
  {
    id: 617,
    name: "Samsung Galaxy Tab S10",
    price: 64999,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
    description:
      "Large-screen tablet suitable for entertainment, reading and productivity.",
    category: "Tablet",
  },
  {
    id: 618,
    name: "Apple iPad Pro",
    price: 99990,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800",
    description:
      "Powerful tablet with a premium display and smooth multitasking experience.",
    category: "Tablet",
  },
  {
    id: 619,
    name: "Lenovo Tab P12",
    price: 29999,
    image: "https://m.media-amazon.com/images/I/81r-RPv-HxL._SL1500_.jpg",
    description:
      "Versatile tablet for online learning, browsing and everyday entertainment.",
    category: "Tablet",
  },
  {
    id: 620,
    name: "Canon EOS R6 Mirrorless Camera",
    price: 189990,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    description:
      "Professional mirrorless camera for high-quality photography and video.",
    category: "Camera",
  },
  {
    id: 621,
    name: "Nikon Z6 Mirrorless Camera",
    price: 159990,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800",
    description:
      "Advanced camera with excellent image quality and creative controls.",
    category: "Camera",
  },
  {
    id: 622,
    name: "Sony Alpha A6400 Camera",
    price: 82990,
    image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=800",
    description:
      "Compact mirrorless camera suitable for photography and content creation.",
    category: "Camera",
  },
];
