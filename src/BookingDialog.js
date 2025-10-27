/** @format */
import { useState } from "react";
import * as React from "react";
//  MUI IMPORT
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import TextField from "@mui/material/TextField";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import Slide from "@mui/material/Slide";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

// FIREBASE IMPORT
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD5brrK1b2MKY8Jd2MYm-S1I7LWBeFHvv0",
  authDomain: "booking-system-c7a21.firebaseapp.com",
  databaseURL: "https://booking-system-c7a21-default-rtdb.firebaseio.com",
  projectId: "booking-system-c7a21",
  storageBucket: "booking-system-c7a21.firebasestorage.app",
  messagingSenderId: "331957727931",
  appId: "1:331957727931:web:d54af2b90624000530ef9e",
  measurementId: "G-DPXN9KKEJR",
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const bookersRef = ref(database, "bookers");

export { database, ref, push };

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction='up' ref={ref} {...props} />;
});

export default function BookingDialog({ open, handleClose }) {
  const [userInputs, setUserInputs] = useState({
    fullName: "",
    phoneNumber: "",
    sellectedService: "",
    time: "",
    date: "",
  });
  // SNAKE BAR REQUIREMENTS
  const [openSnakBar, setOpenSnakBar] = useState(false);
  const handleClick = () => {
    setOpenSnakBar(true);
  };

  const handleCloseSnakeBar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpenSnakBar(false);
  };
  // =========SNAKE BAR REQUIREMENTS======
  return (
    <React.Fragment>
      <Dialog
        disableScrollLock
        fullScreen
        open={open}
        onClose={handleClose}
        slots={{
          transition: Transition,
        }}>
        {/* APP BAR */}
        <AppBar sx={{ position: "relative" }}>
          <Toolbar>
            <IconButton
              edge='start'
              color='inherit'
              onClick={handleClose}
              aria-label='close'>
              <CloseIcon />
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1 }} variant='h6' component='div'>
              Booking
            </Typography>
            <Button
              autoFocus
              color='inherit'
              onClick={() => {
                setUserInputs({
                  ...userInputs,
                  fullName: "",
                  phoneNumber: "",
                  sellectedService: "",
                  time: "",
                  date: "",
                });
                handleClose();
              }}>
              Done
            </Button>
          </Toolbar>
        </AppBar>
        {/* =======APP BAR========== */}
        {/* BOOKING FORM */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            boxSizing: "border-box",
            gap: "20px",
          }}>
          <TextField
            value={userInputs.fullName}
            onChange={(e) => {
              setUserInputs({ ...userInputs, fullName: e.target.value });
            }}
            id='outlined-basic'
            label='Full Name'
            variant='outlined'
          />
          <TextField
            value={userInputs.phoneNumber}
            onChange={(e) => {
              setUserInputs({ ...userInputs, phoneNumber: e.target.value });
            }}
            id='outlined-basic'
            label='Phone Number'
            variant='outlined'
          />
          <FormControl sx={{ m: 1, minWidth: 120, width: "240px" }}>
            <InputLabel id='demo-simple-select-helper-label'>
              Sellect Service
            </InputLabel>
            <Select
              value={userInputs.sellectedService}
              onChange={(e) => {
                setUserInputs({
                  ...userInputs,
                  sellectedService: e.target.value,
                });
              }}
              labelId='demo-simple-select-helper-label'
              id='demo-simple-select-helper'
              label='Sellect Service'>
              <MenuItem value='General medical consultations'>
                General medical consultations
              </MenuItem>
              <MenuItem value='Laboratory Tests'>Laboratory Tests</MenuItem>
              <MenuItem value='Medical Imaging'>Medical Imaging</MenuItem>
              <MenuItem value='Chronic Disease Care'>
                Chronic Disease Care
              </MenuItem>
              <MenuItem value='Pediatrics'>Pediatrics</MenuItem>
              <MenuItem value='Obstetrics and Gynecology'>
                Obstetrics and Gynecology
              </MenuItem>
            </Select>
          </FormControl>
          <TextField
            value={userInputs.date}
            onChange={(e) => {
              setUserInputs({ ...userInputs, date: e.target.value });
            }}
            sx={{ width: "240px" }}
            type='date'
            id='outlined-basic'
            label='Sellect Date'
            variant='outlined'
          />
          <TextField
            value={userInputs.time}
            onChange={(e) => {
              setUserInputs({ ...userInputs, time: e.target.value });
            }}
            sx={{ width: "240px" }}
            type='time'
            id='outlined-basic'
            label='Sellect time'
            variant='outlined'
          />
          <Button
            disabled={
              userInputs.fullName !== "" &&
              userInputs.phoneNumber !== "" &&
              userInputs.sellectedService !== "" &&
              userInputs.time !== "" &&
              userInputs.date !== ""
                ? false
                : true
            }
            onClick={() => {
              const today = new Date();
              const [hours, minutes] = userInputs.time.split(":");
              const inputTime = (+hours * 60 * 60 * 1000) + (+minutes * 60 * 1000);
              const userDate = new Date(userInputs.date);
              const todayOnly = new Date(
                today.getFullYear(),
                today.getMonth(),
                today.getDate()
              );
              const userDateOnly = new Date(
                userDate.getFullYear(),
                userDate.getMonth(),
                userDate.getDate()
              );
              const timeNow =
                today.getHours() * 60 * 60 * 1000 +
                today.getMinutes() * 60 * 1000;
              if (userDateOnly < todayOnly) {
                alert("Plete set available date");
                setUserInputs({ ...userInputs, date: "" });
              } else if (
                userDateOnly.getTime() === todayOnly.getTime() &&
                inputTime < timeNow
              ) {
                alert("Plese set available time");
                setUserInputs({ ...userInputs, time: "" });
              } else {
                push(bookersRef, {
                  fullName: userInputs.fullName,
                  phoneNumber: userInputs.phoneNumber,
                  service: userInputs.sellectedService,
                  time: userInputs.time,
                  date: userInputs.date,
                  isCompleted: false,
                })
                  .then(() => {
                    handleClick();
                  })
                  .catch(() => {
                    alert("Error");
                  });
              }
            }}
            sx={{ background: "#1A7566", width: "300px" }}
            variant='contained'>
            Book
          </Button>
        </div>
        {/* ================BOOKING FORM============= */}
        {/* SNAKE BAR */}
        <Snackbar
          open={openSnakBar}
          autoHideDuration={6000}
          onClose={handleCloseSnakeBar}>
          <Alert
            onClose={handleCloseSnakeBar}
            severity='success'
            variant='filled'
            sx={{ width: "100%" }}>
            Booked successfully
          </Alert>
        </Snackbar>
        {/* ==========SNAKE BAR========== */}
      </Dialog>
    </React.Fragment>
  );
}
