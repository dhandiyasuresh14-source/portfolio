import React from "react";

function MapSection() {
  return (
    <section style={{ width: "100%", marginTop: "60px" }}>

      <h2 style={{
        textAlign: "center",
        fontSize: "42px",
        color: "navy",
        fontWeight:"bold",
        marginBottom: "20px"
      }}>
        FIND ME HERE
      </h2>

      <div style={{
        width: "100%",
        height: "400px",
        borderRadius: "10px",
        overflow: "hidden"
      }}>
        <iframe
  src="https://www.google.com/maps?q=Jodhpur&output=embed"
  style={{
    border: 0,
    width: "100%",
    height: "450px"
  }}
  loading="lazy"
  title="map"
/>
    </div>

    </section>
  );
}

export default MapSection;