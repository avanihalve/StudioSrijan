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
          minHeight: "110px",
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
          <img
            src="/assets/logo1.png"
            alt="Srijan Studio"
            style={{
              width: 80,
              marginRight: 15,
            }}
          />

          <Typography
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: "20px",
              letterSpacing: "2px",
              color: "#1C1C1C",
            }}
          >
            STUDIO SRIJAN
          </Typography>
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
