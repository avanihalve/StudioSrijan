import React from "react";
import { Box, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function InteriorCarousel({ images = [], title = "DESIGNS" }) {
  return (
    <Box sx={{ py: 8, background: "#f7f5f2" }}>
      
      {/* Dynamic Title */}
      <Typography
        variant="h4"
        sx={{
          textAlign: "center",
          fontWeight: 700,
          mb: 4,
          letterSpacing: 1,
        }}
      >
        {title}
      </Typography>

      {/* Carousel */}
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={3}
        breakpoints={{
          0: { slidesPerView: 1 },
          600: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        style={{ padding: "0 40px" }}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <Box
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                transition: "0.3s",
                cursor: "pointer",
                "&:hover": { transform: "scale(1.05)" },
              }}
            >
              <img
                src={img}
                alt={`design-${index}`}
                style={{
                  width: "100%",
                  height: "280px",
                  objectFit: "cover",
                }}
              />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Empty State (optional but pro) */}
      {images.length === 0 && (
        <Typography textAlign="center" mt={4} color="text.secondary">
          No designs available
        </Typography>
      )}
    </Box>
  );
}