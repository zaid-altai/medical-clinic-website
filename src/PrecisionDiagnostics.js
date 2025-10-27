/** @format */
import "./App.css";
// MUI IMPORTS
import Typography from "@mui/material/Typography";

// ANIMATION IMPORT
import { useInView } from "react-intersection-observer";

export default function PrecisionDiagnostics() {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });
  return (
    <div className='info-and-picture'>
      <div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            textAlign: "left",
            boxSizing: "border-box",
            padding: "10px",
            justifyContent: "center",
          }}>
          <div
            style={{ transition: "all 0.5s ease" }}
            ref={ref}
            className={`${inView ? "text-in" : "text-hidden"}`}>
            <Typography
              variant='h7'
              sx={{ color: "#1A7566", fontWeight: "500", fontSize: "1.5rem" }}>
              Welcome to Rami Medical Clinic
            </Typography>
            <Typography
              variant='h5'
              sx={{
                color: "#1a1e1dff",
                fontWeight: "700",
                whiteSpace: "nowrap",
                fontSize: "2rem",
              }}>
              Precision Diagnostics
            </Typography>
            <Typography
              variant='h10'
              sx={{
                color: "#6a6e6eff",
                fontWeight: "400",
                fontSize: "1rem",
                marginBottom: "10%",
              }}>
              Our clinic provides accurate diagnostic services using the latest
              X-ray and ultrasound technologies to accurately assess patients'
              health. We monitor internal organs and detect any conditions or
              disorders early, enabling our doctors to develop precise and
              personalized treatment plans for each patient. Our service aims to
              provide reliable, rapid, and safe diagnoses, while focusing on
              patient comfort and ensuring the highest level of healthcare.
            </Typography>
          </div>
          {/* احصائيات */}
          <div
            ref={ref}
            className={`${inView ? "numbers-in" : "numbers-hidden"}`}
            style={{
              display: "flex",
              width: "100%",
              marginTop: "25px",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              transition: "all 0.5s ease",
            }}>
            <div>
              <span
                style={{
                  color: "#1A7566",
                  fontWeight: "700",
                  fontSize: "2rem",
                }}>
                1500 <br />
              </span>
              <span style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                Expatriate Tests Completed
              </span>
            </div>
            <div>
              <span
                style={{
                  color: "#1A7566",
                  fontWeight: "700",
                  fontSize: "2rem",
                }}>
                98 <br />
              </span>
              <span style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                Test Accuracy Rate
              </span>
            </div>
            <div>
              <span
                style={{
                  color: "#1A7566",
                  fontWeight: "700",
                  fontSize: "2rem",
                }}>
                24 <br />
              </span>
              <span style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                Hour Result Turnaround
              </span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div>
          <img
            ref={ref}
            className={`${inView ? "img-in" : "img-hidden"}`}
            alt="img"
            style={{
              width: "100%",
              heigt: "auto",
              boxShadow: "5px 5px 5px 5px rgb(0, 0, 0, 0.4)",
              transition: "all 0.5s ease",
            }}
            src='/تشخيص دقيق.png'
          />
        </div>
      </div>
    </div>
  );
}
