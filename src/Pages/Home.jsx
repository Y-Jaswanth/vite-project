

import React, { useState, useEffect } from "react";
import Joyride from "react-joyride";
import { useTranslation } from "react-i18next";
import Widget from "../Components/Widget";
import LanguageSwitcher from "../Components/LanguageSwitcher";
import "../App.css";
import LineChart from "../Components/LineChart";

function Home() {
  const { t } = useTranslation();
  const [widgets, setWidgets] = useState(
    JSON.parse(localStorage.getItem("widgets")) || []
  );
  //const [runTour, setRunTour] = useState(!localStorage.getItem("visited"));
  const [runTour, setRunTour] = useState(false); 

  const steps = [
   
    { target: ".header", content: "Home link to navigate to the main page." },
    { target: ".search-input", content: "Search anything here." },
    { target: ".widgets-section", content: "Manage your widgets here." },
  ];

   const startTour = () => {
  localStorage.setItem("visited", true);
  setRunTour(false);
  setTimeout(() => setRunTour(true), 100); // retrigger instantly
};

  useEffect(() => {
    localStorage.setItem("widgets", JSON.stringify(widgets));
  }, [widgets]);

  useEffect(() => {
    if (runTour) localStorage.setItem("visited", true);
  }, [runTour]);

useEffect(() => {
  const handler = () => startTour();
  window.addEventListener("restart-tour", handler);
  return () => window.removeEventListener("restart-tour", handler);
}, []);

  const addWidget = () => {
    const newWidget = {
      id: Date.now(),
      title: `Widget ${widgets.length + 1}`,
      desc: "This is a custom widget.",
    };
    setWidgets([...widgets, newWidget]);
  };

  const deleteWidget = (id) => {
    setWidgets(widgets.filter((w) => w.id !== id));
  };

  return (
    <div className="home">
      
<Joyride
  steps={steps}
  run={runTour}
  continuous
  showSkipButton
  hideCloseButton
  disableOverlayClose
  disableCloseOnEsc
  spotlightPadding={6}
  styles={{
    options: {
      zIndex: 10000,
      primaryColor: "#007bff",
      textColor: "#333",
      backgroundColor: "#fff",
      overlayColor: "rgba(0,0,0,0.45)",
    },
    tooltipContainer: {
      borderRadius: "10px",
      padding: "14px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
    },
    buttonNext: {
      backgroundColor: "#007bff",
      borderRadius: "6px",
      padding: "8px 16px",
    },
    buttonBack: {
      color: "#007bff",
      marginRight: 10,
    },
  }}
  locale={{
    last: "Finish",
    next: "Next",
    back: "Previous",
  }}
  callback={(data) => {
    const { status } = data;
    if (status === "finished") {
      console.log("Tour completed!");
    }
  }}
/>


      <section className="hero">
        <h1>{t("welcome")}</h1>
        <p>{t("description")}</p>
        <button className="btn" onClick={addWidget}>
          {t("addWidget")}
        </button>
        <LanguageSwitcher />
        <div style={{ width: "80%", margin: "40px auto", background: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
  <h2 style={{ marginBottom: "20px" }}>Analytics Overview</h2>
  <LineChart />
</div>
      

      <div className="widgets-section">
        <h3>{t("widgetsTitle")}</h3>
        {widgets.length === 0 ? (
          <p>{t("emptyWidgets")}</p>
        ) : (
          <div className="widgets-grid">
            {widgets.map((w) => (
              <Widget key={w.id} widget={w} onDelete={deleteWidget} />
            ))}
          </div>
        )}
      </div>
      </section>
    </div>
  );
}

export default Home;

