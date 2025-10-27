/** @format */

// MUI IMPORT
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";



export default function ContactUs() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection:"column",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        marginTop:"20px",
      }}>
      <Typography sx={{ color: "#1A7566", fontWeight: "700" }} variant='h3'>
        CONTACT US
      </Typography>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap:"10px",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <TextField sx={{width:"80%", maxWidth:'400px'}} id='standard-basic' label='your name' variant='standard' />
        <TextField
        sx={{width:"80%", maxWidth:'400px'}}
          id='outlined-multiline-static'
          label='Leave your message here'
          multiline
          rows={4}
        />
        <Button variant="outlined">Send</Button>
      </form>
    </div>
  );
}
