import React from "react";
import "./CategoryGrid.css";
import { useOutletContext } from "react-router";
const categories = [
  {
    name: "Potted Plant",
    count: 18,
    img: "https://plus.unsplash.com/premium_photo-1679276715546-19d25b4e1897?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D"
  },
  {
    name: "Potted Plant",
    count: 18,
    img: "https://images.unsplash.com/photo-1679664325742-50a54acb261b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D"
  },
  {
    name: "Potted Plant",
    count: 18,
    img: "https://images.unsplash.com/photo-1679664366174-28f286c381b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D"
  },
  {
    name: "Potted Plant",
    count: 18,
    img: "https://images.unsplash.com/photo-1712239960891-de41587003ee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fG9yY2hpZHxlbnwwfDB8MHx8fDA%3D"
  },
  {
    name: "Potted Plant",
    count: 18,
    img: "https://images.unsplash.com/photo-1676795606790-4f24642b15f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEwfHxvcmNoaWR8ZW58MHwwfDB8fHww"
  },
  {
    name: "Potted Plant",
    count: 18,
    img: "https://images.unsplash.com/photo-1712772538728-168e07f2b68e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE5fHxvcmNoaWR8ZW58MHwwfDB8fHww"
  }
];

export default function CategoryGrid() {
  const { theme } = useOutletContext();
  return (
    <section className={`category-section py-5 ${theme}`}>
      <div className="container p-5  ">
        <h2 className="category-title text-center mb-4">Highlight Categories</h2>
        <div className="row g-3 category-masonry-row">
          {/* Left big square */}
          <div className="col-12 col-md-6">
            <div className="category-masonry-card big animate__animated animate__fadeInUp">
              <img src={categories[0].img} alt={categories[0].name} className="category-masonry-img" />
              <div className="category-masonry-badge">
                
              </div>
            </div>
          </div>
          {/* Right nested grid */}
          <div className="col-12 col-md-6">
            <div className="row g-3">
              {/* Top row: 2 small cards */}
              <div className="col-6">
                <div className="category-masonry-card small animate__animated animate__fadeInUp">
                  <img src={categories[1].img} alt={categories[1].name} className="category-masonry-img" />
                  <div className="category-masonry-badge">
                    
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="category-masonry-card small animate__animated animate__fadeInUp">
                  <img src={categories[2].img} alt={categories[2].name} className="category-masonry-img" />
                  <div className="category-masonry-badge">
                   
                  </div>
                </div>
              </div>
              {/* Bottom row: 3 small cards */}
              <div className="col-4">
                <div className="category-masonry-card small animate__animated animate__fadeInUp">
                  <img src={categories[3].img} alt={categories[3].name} className="category-masonry-img" />
                  <div className="category-masonry-badge">
                   
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="category-masonry-card small animate__animated animate__fadeInUp">
                  <img src={categories[4].img} alt={categories[4].name} className="category-masonry-img" />
                  <div className="category-masonry-badge">
                   
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="category-masonry-card small animate__animated animate__fadeInUp">
                  <img src={categories[5].img} alt={categories[5].name} className="category-masonry-img" />
                  <div className="category-masonry-badge">
                  
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}