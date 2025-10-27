/** @format */

import "./App.css";

// MUI IMPORTS
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";

// ANIMATION IMPORT
import { useInView } from "react-intersection-observer";

// CARD COMPONENT
export default function ServiseCard({ id, img, title, description }) {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0,
    // rootMargin: "0px 0px -350px 0px",
  });
  return (
    <>
      <Card
        key={id}
        ref={ref}
        className={`card ${inView ? "card-in" : "card-hidden"}`}
        sx={{
          maxWidth: 365,
          display: "",
          background: "#F0FFFF",
          transition: "all 0.5s ease",
        }}>
        <CardMedia sx={{ height: 200 }} image={img} title='green iguana' />
        <CardContent>
          <Typography gutterBottom variant='h5' component='div'>
            {title}
          </Typography>
          <Typography variant='body2' sx={{ color: "text.secondary" }}>
            {description}
          </Typography>
        </CardContent>
      </Card>
    </>
  );
}
