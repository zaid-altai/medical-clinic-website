/** @format */

import "./App.css";
import FAQ from "./FAQ";
import { useState } from "react";
import ContactUs from "./ContactUs";
// MUI IMPORTS
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import { Grid } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import TelegramIcon from "@mui/icons-material/Telegram";
import LocationOnIcon from "@mui/icons-material/LocationOn";
// ANIMAITION IMPORT
import ServiseCard from "./Servisecard";
import PrecisionDiagnostics from "./PrecisionDiagnostics";

// SCROLL IMPORT
import { useRef } from "react";
import BookingDialog from "./BookingDialog";



// MAP IMPORT
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";



const pages = ["Home", "Services", "FAQ"];

function App() {
  // DIALOG STATE
  const [open, setOpen] = useState(false);
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  // ===========DIALOG STATE==========
  // SCROLL REF
  const homeRef = useRef(null);
  const servicesRef = useRef(null);
  const faqRef = useRef(null);
  const scrollToServices = (clickedButtonName) => {
    if (clickedButtonName === "Home") {
      homeRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (clickedButtonName === "Services") {
      servicesRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (clickedButtonName === "FAQ") {
      faqRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  // =============SCROLL REF============
  const [anchorElNav, setAnchorElNav] = useState(null);
  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  const servisesData = [
    {
      id: 0,
      img: "/استشارات-طبية.jpg",
      title: "General medical consultations",
      description:
        "Providing consultations by specialized doctors to monitor yourdaily health and diagnose minor conditions.",
    },
    {
      id: 1,
      img: "/فحوصات مختبرية.jpg",
      title: "Laboratory Tests",
      description:
        "Performing all laboratory tests, such as blood and urine tests,to accurately detect various diseases.",
    },
    {
      id: 2,
      img: "/اشعة.jpg",
      title: "Medical Imaging",
      description:
        "Accurate diagnosis of internal organs using ultrasound andX-rays.",
    },
    {
      id: 3,
      img: "/امراض مزمنة.jpeg",
      title: "Chronic Disease Care",
      description:
        "Monitoring and treating chronic diseases such as diabetes andhigh blood pressure to ensure better health control.",
    },
    {
      id: 4,
      img: "/اطفال.png",
      title: "Pediatrics",
      description:
        "Providing comprehensive care for children, from routinevaccinations to comprehensive diagnosis and treatment.",
    },
    {
      id: 5,
      img: "/ولادة.jpg",
      title: "Obstetrics and Gynecology",
      description:
        "Pregnancy and childbirth follow-up, and regular women's healthcheck-ups with a specialized team.",
    },
  ];
   const position = [33.3128, 44.3615];
  return (
    <div className='App'>
      {/* APP BAR */}
      <AppBar
        style={{ background: "#5CC8FF", position: "fixed", zIndex: "10" }}
        position='static'>
        <Container maxWidth='xl'>
          <Toolbar disableGutters>
            {/* <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} /> */}
            <Typography
              variant='h6'
              noWrap
              component='a'
              href='#app-bar-with-responsive-menu'
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}>
              <img
                style={{
                  width: "50px",
                  borderRadius: "50%",
                }}
                src='/logo.jpg'
                alt='img'
              />
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size='large'
                aria-label='account of current user'
                aria-controls='menu-appbar'
                aria-haspopup='true'
                onClick={handleOpenNavMenu}
                color='inherit'>
                <MenuIcon />
              </IconButton>
              <Menu
                id='menu-appbar'
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: "block", md: "none" } }}>
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu}>
                    <Typography
                      onClick={() => {
                        scrollToServices(page);
                      }}
                      sx={{ textAlign: "center" }}>
                      {page}
                    </Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            <Typography
              variant='h5'
              noWrap
              component='a'
              href='#app-bar-with-responsive-menu'
              sx={{
                mr: 2,
                display: { xs: "flex", md: "none" },
                flexGrow: 1,
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}>
              <img
                style={{
                  width: "50px",
                  borderRadius: "50%",
                }}
                src='/logo.jpg'
                alt='img'
              />
            </Typography>
            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
              {pages.map((page) => (
                <Button
                  key={page}
                  onClick={() => {
                    handleCloseNavMenu();
                    scrollToServices(page);
                  }}
                  sx={{ my: 2, color: "white", display: "block" }}>
                  {page}
                </Button>
              ))}
            </Box>
            <Button
              onClick={handleClickOpen}
              style={{
                background: "#1A7566",
              }}
              variant='contained'>
              BOOK NOW
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
      {/* ======APP BAR======= */}
      {/* ============================================================= */}
      {/* IMG AND TITLE */}
      <Box
        ref={homeRef}
        sx={{
          background: "url(/top-background.jpg) no-repeat center center/cover;",
          height: "500px",
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          marginBottom: "10px",
          paddingTop: "10%",
        }}>
        <div
          style={{
            backgroundColor: "rgba(41, 35, 35, 0.28)",
            width: "100%",
            padding: "5%",
            boxSizing: "border-box",
          }}>
          <Typography
            style={{
              color: "white",
              fontSize: "3rem",
              fontWeight: "900",
            }}
            variant='h2'>
            Health care with the latest technology
          </Typography>
          <Typography
            style={{
              color: "#F0FFFF",
              fontSize: "2rem",
              fontWeight: "700",
            }}
            variant='h4'>
            Book appointments easily and comfortably with the best health
            services.
          </Typography>
        </div>
      </Box>
      {/* ======IMG AND TITLE======= */}
      {/* ====================================================================== */}
      <div style={{ background: "hsl(0, 0%, 98%)" }}>
        <Typography variant='h6' sx={{ color: "#1A7566", fontWeight: "500" }}>
          Our Diagnostic Services
        </Typography>
        <Typography variant='h4' sx={{ color: "#445146ff", fontWeight: "700" }}>
          Comprehensive Care
        </Typography>
      </div>
      {/* ======================================================================== */}
      {/* SERVICES */}
      <Grid
        ref={servicesRef}
        container
        spacing={2}
        sx={{
          padding: "3%",
          boxSizing: "border-box",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          background: "hsl(0, 0%, 98%)",
        }}>
        {servisesData.map((element) => {
          return (
            <Grid item xs={12} sm={6} md={4} lg={3}>
              {/* component */}
              <ServiseCard
                id={element.id}
                img={element.img}
                title={element.title}
                description={element.description}
              />
            </Grid>
          );
        })}
      </Grid>
      {/* ======SERVICES======== */}
      {/* ==================================================== */}
      {/* PRECISION DIAGNOSTICS */}
      <PrecisionDiagnostics />
      {/* =====================PRECISION DIAGNOSTICS============ */}

      {/* FAQ */}
      <div ref={faqRef}>
        <FAQ />
      </div>
      {/* ===============FAQ============= */}
      {/* CONTACT US */}
      <hr style={{width:'100%', marginTop:"25px"}} />
      <ContactUs />
      {/* ==========CONTACT US============ */}
      {/* MAP */}
          {/* <MapContainer style={{
            width:"200px",
            height:"200px",
          }} center={position} zoom={13} scrollWheelZoom={false}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>
          هنا موقع العيادة 📍
        </Popup>
      </Marker>
    </MapContainer> */}
      {/* ====MAP==== */}
      {/* FOOTER */}
      <div
        className='footer'
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
          padding: "25px",
          width: "100%",
          height: "400px",
          background: "rgba(65, 67, 67, 1)",
          marginTop: "20px",
        }}>
        {/* CONTACT */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <Typography
            sx={{ color: "rgba(209, 220, 221, 1)", fontWeight: "700" }}
            variant='h4'>
            Contact information
          </Typography>
          <Typography
            sx={{ color: "gray", display: "flex", gap: "5px" }}
            variant='h6'>
            <LocationOnIcon />
            <div>Los Angeles, CA 90012</div>
          </Typography>
          <Typography
            sx={{ color: "gray", display: "flex", gap: "5px" }}
            variant='h6'>
            <TelegramIcon />
            <div>https://t.me/Nsrc</div>
          </Typography>
          <Typography
            sx={{ color: "gray", display: "flex", gap: "5px" }}
            variant='h6'>
            <WhatsAppIcon />
            <div>0035782</div>
          </Typography>
        </div>

        {/* SUMMERY */}
        <div sx={{ display: "flex", flexDirection: "column" }}>
          <Typography
            variant='h4'
            sx={{ color: "rgba(209, 220, 221, 1)", fontWeight: "700" }}>
            Rami Medical Clinic
          </Typography>
          <Typography variant='h6' sx={{ color: "gray" }}>
            A trusted medical clinic providing professional healthcare, accurate
            diagnostics, and compassionate patient care for the whole family.
          </Typography>
          <Typography>
            <FacebookIcon />
            <span> </span>
            <InstagramIcon />
            <span> </span>
            <TwitterIcon />
            <span> </span>
          </Typography>
        </div>
        {/* QUICK LINKS */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <Typography
            sx={{ color: "rgba(209, 220, 221, 1)", fontWeight: "700" }}
            variant='h4'>
            Quick links
          </Typography>
          <Typography
            className='quick-button'
            onClick={() => {
              scrollToServices("Home");
            }}
            sx={{
              color: "gray",
              cursor: "pointer",
              transition: "all 0.5s ease",
              fontWeight: "700",
            }}
            variant='h6'>
            Home
          </Typography>
          <Typography
            className='quick-button'
            onClick={() => {
              scrollToServices("Services");
            }}
            sx={{
              color: "gray",
              cursor: "pointer",
              transition: "all 0.5s ease",
              fontWeight: "700",
            }}
            variant='h6'>
            Services
          </Typography>
          <Typography
            className='quick-button'
            onClick={() => {
              scrollToServices("FAQ");
            }}
            sx={{
              color: "gray",
              cursor: "pointer",
              transition: "all 0.5s ease",
              fontWeight: "700",
            }}
            variant='h6'>
            FAQ
          </Typography>
        </div>
      </div>
      {/* COPYRIGHT */}
      <div style={{ background: "rgba(65, 67, 67, 1)", paddingBottom: "20px" }}>
        Copyright © {new Date().getFullYear()}
      </div>
      {/* ==============FOOTER============ */}
      {/* BOOKING DIALOG */}
      <BookingDialog open={open} handleClose={handleClose} />
      {/* ===========BOOKING DIALOG======== */}
    </div>
  );
}

export default App;
