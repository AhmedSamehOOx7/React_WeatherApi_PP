import { useState, useEffect } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import { useTranslation } from "react-i18next";
import moment from "moment/min/moment-with-locales";
  import { useSelector, useDispatch } from 'react-redux'
import { fetchWeather } from "./features/changeResult/changeResult";
import CircularProgress from '@mui/material/CircularProgress';

const theme = createTheme({
  typography: {
    fontFamily: ["Poppins"],
  },
});
 const App = () => {

  const { t, i18n } = useTranslation();
 
  const [language, setLanguage] = useState("ar");
  const tempResult = useSelector((state) => state.changeResult.changeResult)
  const temp = useSelector((state) => state.changeResult.weatherData)
  const isLoading = useSelector((state) => state.changeResult.loading)
  const dispatch = useDispatch()

  console.log(tempResult)
const date = moment().locale(language).format("LL");
function handleClick() {
  if (language === "ar") {
    moment.locale("en");
    i18n.changeLanguage("en");
    setLanguage("en");
  } else {
    moment.locale("ar");
    i18n.changeLanguage("ar");
    setLanguage("ar");
  }
}
 
  useEffect(() => {
    dispatch(fetchWeather());
    i18n.changeLanguage(language);
  }, []);
  return (
    <>
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100vh",
            }}
          >
            <div
              style={{
                width: "100%",
                backgroundColor: "rgb(28 52 91 / 36%)",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0 11px 1px rgba(0, 0, 0, 0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "start",
                  alignItems: "end",
                  marginBottom: "10px",
                }}
                dir={language === "ar" ? "rtl" : "ltr"}
              >
                <Typography variant="h2" style={{ marginRight: "20px" }}>
                  {t("Egypt")}
                </Typography>
                <Typography variant="h5" style={{ marginRight: "20px" }}>
                  {date}
                </Typography>
              </div>
              <hr />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  marginTop: "20px",
                }}
                dir={language === "ar" ? "rtl" : "ltr"}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    {isLoading ? (
                      <CircularProgress size="30px" aria-label="Loading…"/>
                    ) : (
                      <Typography variant="h1" style={{ textAlign: "right" }}>
                        {temp.number}
                      </Typography>
                    )}
                    <img style={{ width: '100px' }}
                      src={`https://openweathermap.org/img/wn/${temp.icon}.png`}
                      alt={temp.description}
                    />
                  </div>
                  <Typography variant="h6">{t(temp.description)}</Typography>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <h5>{t("min")}: {temp.min}</h5>
                    <h5 style={{ margin: "0 10px" }}> | </h5>
                    <h5>{t("max")}: {temp.max}</h5>
                  </div>
                </div>

                <CloudIcon
                  style={{ fontSize: "200px", color: "rgb(28, 52, 91 / 36%)" }}
                />
              </div>
            </div>
            <Button disableRipple
              dir={language === "ar" ? "rtl" : "ltr"}
              style={{
                display: "flex",
                justifyContent: "end",
                marginTop: "10px",
                color: "#ccc",
                width: "100%",
                
              }}
              variant="text"
              onClick={handleClick}
            >
              {language === "ar" ? "English" : "عربي"}
            </Button>
          </div>
        </Container>
      </ThemeProvider>
    </>
  );
}
export default App;
