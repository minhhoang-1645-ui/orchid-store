 import React from 'react';
  import flower2 from '../../assets/flower/white.jpg';
  import flower3 from '../../assets/flower/perpor.jpg';

 const ListOfOrchids = [
  {
    id: 1,
    name: "Phalaenopsis",
    image: "https://images.unsplash.com/photo-1597924178416-8fe953db3dc1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTYzfHxvcmNoaWR8ZW58MHwwfDB8fHww",
    description: "Also known as the moth orchid, popular for its beautiful and long-lasting flowers.",
    origin: "Southeast Asia"
  },
  {
    id: 2,
    name: "Cattleya",
    image: flower2,
    description: "Known as the queen of orchids, famous for its large and fragrant blooms.",
    origin: "Central and South America"
  },
  {
    id: 3,
    name: "Dendrobium",
    image: flower3,
    description: "A diverse genus with many species, often used in floral arrangements.",
    origin: "Asia, Australia, Pacific Islands"
  },
  {
    id: 4,
    name: "Vanda",
    image: "https://images.unsplash.com/photo-1586799958784-8687bc5d659f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8b3JjaGlkfGVufDB8MHwwfHx8MA%3D%3D",
    description: "Admired for their vibrant colors and large, showy flowers.",
    origin: "Asia"
  },
  {
    id: 5,
    name: "Oncidium",
    image: "https://images.unsplash.com/photo-1632011433298-689d8a6135a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8b3JjaGlkfGVufDB8MHwwfHx8MA%3D%3D",
    description: "Also called 'dancing lady' orchids due to their flower shape.",
    origin: "Central and South America"
  },
  {
    id: 6,
    name: "Miltonia",
    image:  "https://images.unsplash.com/photo-1516477266610-9e4c763da721?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b3JjaGlkfGVufDB8MHwwfHx8MA%3D%3D",
    description: "Known as the pansy orchid for its resemblance to pansy flowers.",
    origin: "Brazil"
  },
  {
    id: 7,
    name: "Paphiopedilum",
    image: "https://images.unsplash.com/photo-1622050025619-ea3f042f1516?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "Also called lady's slipper orchids, unique pouch-shaped flowers.",
    origin: "Southeast Asia"
  },
  {
    id: 8,
    name: "Cymbidium",
    image: "https://images.unsplash.com/photo-1629155035608-786f7fc9d9ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "Popular for their long-lasting sprays of flowers.",
    origin: "Asia, Australia"
  },
  {
    id: 9,
    name: "Brassia",
    image: "https://images.unsplash.com/photo-1712239960891-de41587003ee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "Known as spider orchids due to their long, narrow petals.",
    origin: "Central and South America"
  },
  {
    id: 10,
    name: "Zygopetalum",
    image: "https://images.unsplash.com/photo-1618080606404-4ae39d25067b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "Fragrant flowers with striking patterns.",
    origin: "South America"
  },
  {
    id: 11,
    name: "Epidendrum",
    image: "https://images.unsplash.com/photo-1712772538098-48fb6a04d3e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "A large genus with many colorful species.",
    origin: "Americas"
  },
  {
    id: 12,
    name: "Masdevallia",
    image: "https://images.unsplash.com/photo-1671366659729-932ea4010e27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "Small, triangular flowers, often brightly colored.",
    origin: "Andes Mountains"
  },
  {
    id: 13,
    name: "Lycaste",
    image: "https://images.unsplash.com/photo-1706315863682-76b4b08c37c7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "Known for their large, waxy flowers.",
    origin: "Central and South America"
  },
  {
    id: 14,
    name: "Bulbophyllum",
    image: "https://images.unsplash.com/photo-1573816725531-0dadf0fd0c31?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "The largest orchid genus, with unusual flower shapes.",
    origin: "Worldwide (tropics)"
  },
  {
    id: 15,
    name: "Coelogyne",
    image: "https://images.unsplash.com/photo-1713129335930-6656bf979bb5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "Elegant, often fragrant flowers.",
    origin: "Asia"
  },
  {
    id: 16,
    name: "Encyclia",
    image: "https://images.unsplash.com/photo-1532010570318-6da2e0ad794f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjZ8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D",
    description: "Known for their star-shaped flowers.",
    origin: "Americas"
  }
];
export default ListOfOrchids; 