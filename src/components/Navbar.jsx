import * as React from "react";
import { Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";

const pages = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "#F7F5F2", // warm soft white
        borderBottom: "1px solid #e5e0da",
      }}
    >
      <Toolbar
        sx={{
          px: { xs: 2, md: 8 },
          minHeight: "90px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          {/* Logo */}
          <img
            src="/assets/logo1.png"
            alt="Studio Srijan"
            style={{
              width: 90,
              height: 90,
              objectFit: "contain",
              marginRight: 30,
            }}
          />

          {/* Brand Name */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              lineHeight: 1,
            }}
          >
            <Typography
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: { xs: "20px", md: "35px" },
                fontWeight: 600,
                color: "#2B2B2B",
                letterSpacing: "1px",
                lineHeight: 1,
              }}
            >
              Studio Srijan
            </Typography>

            {/* Gold Divider */}
            <Box
              sx={{
                width: { xs: "60px", md: "100px" },
                height: "2px",
                bgcolor: "#C8A96A",
                my: 0.8,
              }}
            />

            <Typography
              sx={{
                fontFamily: '"Allura", cursive',
                fontSize: { xs: "18px", md: "24px" },
                color: "#B66A3C",
                ml: 1,
                lineHeight: 1,
              }}
            >
              by Priya Prasad
            </Typography>
          </Box>
        </Box>

        {/* Mobile Menu */}
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <IconButton onClick={handleOpenNavMenu}>
            <MenuIcon sx={{ color: "#1C1C1C" }} />
          </IconButton>

          <Menu
            anchorEl={anchorElNav}
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
          >
            {pages.map((page) => (
              <MenuItem
                key={page.name}
                component={Link}
                to={page.path}
                onClick={handleCloseNavMenu}
              >
                {page.name}
              </MenuItem>
            ))}
          </Menu>
        </Box>

        {/* Desktop Menu */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
          {pages.map((page) => (
            <Button
              key={page.name}
              component={Link}
              to={page.path}
              sx={{
                fontFamily: "Poppins, sans-serif",
                color: "#1C1C1C",
                fontSize: "15px",
                letterSpacing: "1px",
                position: "relative",
                "&:hover": {
                  background: "transparent",
                  color: "#C8A96A", // luxury gold
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: -5,
                  left: 0,
                  width: 0,
                  height: "2px",
                  background: "#C8A96A",
                  transition: "0.3s",
                },
                "&:hover::after": {
                  width: "100%",
                },
              }}
            >
              {page.name}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
