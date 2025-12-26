

import React, { useEffect, useState } from "react";

const cities = [
  { name: "Lagos", timezone: "Africa/Lagos" },
  { name: "Dakar", timezone: "Africa/Dakar" },
  { name: "Nairobi", timezone: "Africa/Nairobi" },
  { name: "Toronto", timezone: "America/Toronto" },
  { name: "Kigali", timezone: "Africa/Kigali" },
  { name: "Cape Town", timezone: "Africa/Johannesburg" },
  { name: "Cairo", timezone: "Africa/Cairo" }
];

const TimezoneBar = () => {
  const [times, setTimes] = useState({});

  useEffect(() => {
    const updateTimes = () => {
      const newTimes = {};
      cities.forEach(city => {
        newTimes[city.name] = new Date().toLocaleTimeString("en-US", {
          timeZone: city.timezone,
          hour: "2-digit",
          minute: "2-digit",
        });
      });
      setTimes(newTimes);
    };

    updateTimes();

    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      {cities.map(city => (
        <div key={city.name} style={styles.item}>
          <div style={styles.city}>{city.name}</div>
          <div style={styles.time}>{times[city.name]}</div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    padding: "12px 0",
    //background: "linear-gradient(135deg, #4b79a1, #283e51)",
  },
  item: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  city: {
    fontSize: "14px",
    fontWeight: "600",
  },
  time: {
    fontSize: "13px",
    color: "white",
  }
};

export default TimezoneBar;


