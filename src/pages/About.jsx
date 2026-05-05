import React from "react";
import { Box, Typography, Grid, Container } from "@mui/material";

export default function About() {
  return (
    <Box sx={{ background: "#f7f5f2" }}>

      {/* HERO IMAGE */}
      <Box
        sx={{
          height: "50vh",
          backgroundImage: `url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          variant="h3"
          sx={{
            color: "#fff",
            fontWeight: 700,
            background: "rgba(0,0,0,0.4)",
            px: 4,
            py: 1,
            borderRadius: 2,
          }}
        >
          About Studio Srijan
        </Typography>
      </Box>

      <Container sx={{ py: 8 }}>

        {/* ABOUT TEXT + IMAGE */}
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" fontWeight={700} mb={2}>
              Crafting Beautiful Spaces
            </Typography>

            <Typography color="text.secondary" lineHeight={1.8}>
              Studio Srijan is a premium interior design company focused on
              delivering innovative and aesthetic living environments. We
              combine creativity with functionality to design homes, offices
              and commercial spaces that inspire modern living.
              <br /><br />
              Our philosophy is simple — timeless design, elegant materials,
              and spaces that reflect personality and purpose.
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e"
              sx={{
                width: "100%",
                borderRadius: 4,
                boxShadow: "0 12px 24px rgba(0,0,0,0.1)",
              }}
            />
          </Grid>
        </Grid>

        {/* IMAGE STRIP */}
        <Grid container spacing={3} sx={{ mt: 6 }}>
          {["https://images.unsplash.com/photo-1615874959474-d609969a20ed", "https://images.unsplash.com/photo-1584622650111-993a426fbf0a", "https://images.unsplash.com/photo-1584622650111-993a426fbf0a"].map(
            (img, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Box
                  component="img"
                  src={img}
                  sx={{
                    width: "100%",
                    height: 250,
                    objectFit: "cover",
                    borderRadius: 3,
                    transition: "0.3s",
                    "&:hover": { transform: "scale(1.04)" },
                  }}
                />
              </Grid>
            )
          )}
        </Grid>

        {/* ADDRESS */}
        <Box sx={{ mt: 8, textAlign: "center" }}>
          <Typography variant="h5" fontWeight={600}>
            Our Studio
          </Typography>
          <Typography color="text.secondary" mt={1}>
            13, Pragati Nagar front of Water Tank near Rajendra Nagar INDORE (Madhya Pradesh)
          </Typography>
        </Box>

        {/* MAP */}
        <Box
          sx={{
            mt: 4,
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
          }}
        >
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.4495782799977!2d75.82779447056198!3d22.67430192028372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fc3fd691c487%3A0x9713a25c9b4e5793!2s13%2C%20Pragati%20Nagar%20Rd%2C%20Rajendra%20Nagar%2C%20Pragati%20Nagar%2C%20Indore%2C%20Madhya%20Pradesh%20452012!5e0!3m2!1sen!2sin!4v1775213050699!5m2!1sen!2sin"
            width="100%"
            height="400"
            loading="lazy"
            style={{ border: 0 }}
          ></iframe>
        </Box>

      </Container>
    </Box>
  );
}
