import React, { useEffect, useState } from "react";
import InteriorCarousel from "../components/InteriorCarousel";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [activeCategory, setActiveCategory] = useState("false ceiling");


  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", background: "#F7F5F2" }}>

      {/* HERO */}
      <section
        style={{
          height: isMobile ? "80vh" : "90vh",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          padding: isMobile ? "30px" : "80px",
          color: "white",
        }}
      >
        <div style={{ maxWidth: "600px" }}>

          <h1
            style={{
              fontSize: isMobile ? "32px" : "60px",
              fontFamily: "Playfair Display, serif",
              marginBottom: "20px",
            }}
          >
            Crafting Timeless Interior Spaces
          </h1>

          <p style={{ fontSize: isMobile ? "14px" : "18px", marginBottom: "30px" }}>
            Luxury interiors designed with warmth, elegance and modern sophistication —
            crafting beautiful spaces since 2015.
          </p>

          <button
            onClick={() => navigate("/contact")}
            style={{
              ...btnStyle,
              background: "transparent",
              border: "2px solid #C8A96A",
              fontSize: isMobile ? "14px" : "16px",
            }}
          >
            Book Consultation
          </button>
        </div>
      </section>


      {/* ABOUT */}
      <section style={{ padding: isMobile ? "50px 20px" : "80px 100px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: "40px",
            alignItems: "center",
          }}
        >
          <div>
            <h2 style={heading}>Designing With Purpose</h2>
            <p style={text}>
              At <b>Studio Srijan</b>, we believe that every space tells a story. Our approach goes beyond aesthetics — we create environments that reflect your personality, lifestyle, and aspirations. With a deep understanding of design principles and a passion for detail, we transform ordinary spaces into extraordinary experiences.

              From concept to completion, our team carefully curates every element — from materials and textures to lighting and spatial flow. We blend modern sophistication with timeless elegance, ensuring that each project remains relevant and inspiring for years to come.

              With a strong foundation built on creativity, functionality, and innovation, Studio Srijan has been delivering thoughtfully designed spaces since 2015, turning visions into reality with precision and care.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2070"
            alt="interior"
            style={{ width: "100%", borderRadius: "10px" }}
          />
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: isMobile ? "60px 20px" : "30px 250px", background: "#E9DCCB" }}>
        <h2 style={{ ...heading, textAlign: "center" }}>Our Expertise</h2>

        {serviceSections.map((section, i) => (
          <div key={i} style={{ marginTop: "50px" }}>
            <h3 style={{
              borderLeft: "4px solid #C8A96A",
              paddingLeft: "10px",
              marginBottom: "30px"
            }}>
              {section.category}
            </h3>

            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "30px"
            }}>
              {section.items.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  style={{
                    background: "white",
                    padding: "25px",
                    borderRadius: "16px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
                  }}
                >
                  <h4>{item.title}</h4>
                  <p style={{ fontSize: "14px", color: "#555" }}>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* PROJECTS */}
      <section
        style={{
          padding: isMobile ? "50px 20px" : "90px 100px",
          background: "linear-gradient(to bottom, #f8f6f2, #ffffff)",
        }}
      >
        <h2
          style={{
            ...heading,
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          Design Showcase
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Explore our curated interior transformations
        </p>

        {/* CATEGORY BUTTONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "40px",
          }}
        >
          {Object.keys(projectData).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                padding: "10px 18px",
                borderRadius: "30px",
                border: activeCategory === category ? "none" : "1px solid #ddd",
                background:
                  activeCategory === category
                    ? "linear-gradient(135deg, #C8A96A, #a88a4a)"
                    : "white",
                color: activeCategory === category ? "#fff" : "#444",
                cursor: "pointer",
                textTransform: "capitalize",
                fontWeight: "500",
                boxShadow:
                  activeCategory === category
                    ? "0 4px 12px rgba(200,169,106,0.3)"
                    : "0 2px 6px rgba(0,0,0,0.05)",
                transition: "all 0.3s ease",
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* CAROUSEL */}
        <div
          style={{
            margin: "0 auto",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            background: "#fff",
            padding: "20px",
          }}
        >
          <InteriorCarousel
            images={projectData[activeCategory]}
            title={`${activeCategory.toUpperCase()} DESIGNS`}
          />
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section
        style={{
          padding: isMobile ? "50px 20px" : "80px 100px",
          background: "#1C1C1C",
          color: "white",
        }}
      >
        <h2 style={{ ...heading, color: "#C8A96A", textAlign: "center" }}>
          Voices of Trust
        </h2>

        <p style={{ maxWidth: "700px", margin: "auto", textAlign: "center" }}>
          “Srijan Studio transformed our home into a masterpiece.”
        </p>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "80px 20px" }}>
        <h2 style={heading}>Ready to Design Your Dream Space?</h2>
        <motion.button onClick={() => navigate("/contact")} whileHover={{ scale: 1.05 }} style={btnStyle}>
          Start Your Project
        </motion.button>
      </section>

    </div>
  );
}

const heading = {
  fontSize: "40px",
  fontFamily: "Playfair Display, serif",
  marginBottom: "20px",
  color: "#1C1C1C",
};

const text = {
  fontSize: "18px",
  lineHeight: 1.6,
};

const btnStyle = {
  padding: "14px 28px",
  background: "#C8A96A",
  color: "white",
  border: "none",
  cursor: "pointer",
};
const card = {
  background: "white",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
  textAlign: "center",
  transition: "0.3s"
};
const serviceSections = [
  {
    category: "Design Services",
    items: [
      {
        title: "Interior Design",
        desc: "Elegant, functional interiors tailored to your lifestyle, balancing aesthetics with comfort and usability.",
      },
      {
        title: "Architectural Exteriors",
        desc: "Striking facades and exterior designs that create a powerful first impression with modern elegance.",
      },
      {
        title: "Floor Planning",
        desc: "Optimized layouts that enhance space utilization, flow, and overall living experience.",
      },
    ],
  },
  {
    category: "Specialized Spaces",
    items: [
      {
        title: "Luxury Bedroom Retreats",
        desc: "Calm, sophisticated bedroom designs that offer comfort, relaxation, and personal style.",
      },
      {
        title: "Modern Kitchen Concepts",
        desc: "Smart, modular kitchens designed for efficiency, functionality, and a premium look.",
      },
    ],
  },
  {
    category: "Execution & Civil Work",
    items: [
      {
        title: "Complete Civil Solutions",
        desc: "RCC structures, masonry, plastering, flooring, painting, waterproofing, false ceiling, cladding, woodwork, metal work, glass work, and landscaping.",
      },
    ],
  },
];
const projectData = {
  "false ceiling": [
    "/assets/FalseCelling/falseCeiling.jpeg",
    "/assets/FalseCelling/falseCeiling2.jpeg",
    "/assets/FalseCelling/falseCeiling3.jpeg",
    "/assets/FalseCelling/falseCeiling4.jpeg",
    "/assets/FalseCelling/falseCeiling5.jpeg",
    "/assets/FalseCelling/falseCeiling6.jpeg",
    "/assets/FalseCelling/falseCeiling7.jpeg",
    "/assets/FalseCelling/falseCeiling8.jpeg",
    "/assets/FalseCelling/falseCeiling9.jpeg",
    "/assets/FalseCelling/falseCeiling10.jpeg",
  ],
  "kids room": [
    "/assets/KidsRoom/kroom1.jpeg",
    "/assets/KidsRoom/kroom2.jpeg",
    "/assets/KidsRoom/kroom3.jpeg",
    "/assets/KidsRoom/kroom4.jpeg",
    "/assets/KidsRoom/kroom5.jpeg",
    "/assets/KidsRoom/kroom6.jpeg",
    "/assets/KidsRoom/kroom7.jpeg",
    "/assets/KidsRoom/kroom8.jpeg",
    "/assets/KidsRoom/kroom9.jpeg",
    "/assets/KidsRoom/kroom10.jpeg",
    "/assets/KidsRoom/kroom11.jpeg",
    "/assets/KidsRoom/kroom12.jpeg",


  ],
  kitchen: [
    "/assets/Kitchen/kitchen1.jpeg",
    "/assets/Kitchen/kitchen2.jpeg",
    "/assets/Kitchen/kitchen3.jpeg",
    "/assets/Kitchen/kitchen4.jpeg",
  ],
  "living room": [
    "/assets/LivingRoom/lroom1.jpeg",
    "/assets/LivingRoom/lroom2.jpeg",
    "/assets/LivingRoom/lroom3.jpeg",
    "/assets/LivingRoom/lroom4.jpeg",
    "/assets/LivingRoom/lroom5.jpeg",
    "/assets/LivingRoom/lroom6.jpeg",
    "/assets/LivingRoom/lroom7.jpeg",
    "/assets/LivingRoom/lroom8.jpeg",
    "/assets/LivingRoom/lroom9.jpeg",
    "/assets/LivingRoom/lroom10.jpeg",
    "/assets/LivingRoom/lroom11.jpeg",
    "/assets/LivingRoom/lroom12.jpeg",
    "/assets/LivingRoom/lroom13.jpeg",
    
  ],
  mandir: [
    "/assets/Mandir/mandir1.jpeg",
    "/assets/Mandir/mandir2.jpeg",
    "/assets/Mandir/mandir3.jpeg",
    "/assets/Mandir/mandir4.jpeg",
    "/assets/Mandir/mandir5.jpeg",

  ],
  "master bedroom": [
    "/assets/MasterBedroom/mdroom1.jpeg",
    "/assets/MasterBedroom/mdroom2.jpeg",
    "/assets/MasterBedroom/mdroom3.jpeg",
    "/assets/MasterBedroom/mdroom4.jpeg",
    "/assets/MasterBedroom/mdroom5.jpeg",
    "/assets/MasterBedroom/mdroom6.jpeg",
    "/assets/MasterBedroom/mdroom7.jpeg",
    "/assets/MasterBedroom/mdroom8.jpeg",
    "/assets/MasterBedroom/mdroom9.jpeg",
    "/assets/MasterBedroom/mdroom10.jpeg",
    "/assets/MasterBedroom/mdroom11.jpeg",
    
  ],
   "Floor Plan": [
    "/assets/MasterBedroom/mdroom1.jpeg",
    "/assets/MasterBedroom/mdroom2.jpeg",
    "/assets/MasterBedroom/mdroom3.jpeg",
    "/assets/MasterBedroom/mdroom4.jpeg",
    "/assets/MasterBedroom/mdroom5.jpeg",
    "/assets/MasterBedroom/mdroom6.jpeg",
    "/assets/MasterBedroom/mdroom7.jpeg",
    "/assets/MasterBedroom/mdroom8.jpeg",
    "/assets/MasterBedroom/mdroom9.jpeg",
    "/assets/MasterBedroom/mdroom10.jpeg",
    "/assets/MasterBedroom/mdroom11.jpeg",
    
  ],
};