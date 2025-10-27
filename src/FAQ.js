/** @format */

// MUI IMPORTS
import Typography from "@mui/material/Typography";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FAQ() {
  return (
    <>
      <Typography variant='h3' sx={{ color: "#1A7566", fontWeight: "700" }}>
        FAQ
      </Typography>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "80%",
          marginLeft: "10%",
        }}>
        {/* QUESTION */}
        <Accordion sx={{ background: "#F0FFFF" }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls='panel1-content'
            id='panel1-header'>
            <Typography component='span'>
              How long does the examination take in the clinic?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            The time varies depending on the service and the condition, but the
            average examination time is 15 to 30 minutes to ensure an accurate
            and comprehensive diagnosis is provided to the patient.
          </AccordionDetails>
        </Accordion>
        {/* ============QUESTION============ */}
        {/* QUESTION */}
        <Accordion sx={{ background: "#F0FFFF" }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls='panel1-content'
            id='panel1-header'>
            <Typography component='span'>
              Does the clinic have a section for women and children?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            Yes, we have doctors specializing in obstetrics, gynecology, and
            pediatrics, with appointments tailored to these groups to ensure
            privacy and comfort.
          </AccordionDetails>
        </Accordion>
        {/* ============QUESTION============ */}
        {/* QUESTION */}
        <Accordion sx={{ background: "#F0FFFF" }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls='panel1-content'
            id='panel1-header'>
            <Typography component='span'>
              Are follow-up services available after the examination?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            Yes, we provide follow-up sessions depending on the patient's
            condition, either in the clinic or via remote medical consultation
            for some cases that do not require a physical visit.
          </AccordionDetails>
        </Accordion>
        {/* ============QUESTION============ */}
        {/* QUESTION */}
        <Accordion sx={{ background: "#F0FFFF" }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls='panel1-content'
            id='panel1-header'>
            <Typography component='span'>
              What do I do if I can't make the appointment?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            You can change or cancel your appointment through the website or by
            calling the clinic 12–24 hours before the appointment to reschedule
            at no additional charge.
          </AccordionDetails>
        </Accordion>
        {/* ============QUESTION============ */}
      </div>
    </>
  );
}
