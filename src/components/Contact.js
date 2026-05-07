import React from "react";
import emailjs from "@emailjs/browser";

function Contact() {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_neeru27",     
      "template_t11iai6",   
      e.target,
      "Zp5FieTsfyIIGUQD9"     
    )
    .then(() => {
      alert("Message sent successfully 🚀");
      e.target.reset();
    })
    .catch((error) => {
        console.log(error);  
      alert("Something went wrong ❌");
    });
  };

  return (
    <section id="contact" style={{ background: "#f4f4f8", padding: "80px 20px" }}>
      <div style={{ maxWidth: "900px", margin: "auto", textAlign: "center" }}>

        <h2 style={{ fontSize: "48px", color: "navy", fontWeight: "bold" ,}}>
          HERE'S A CONTACT FORM
        </h2>

        <h3 style={{padding:"30px"}}>Have Any Questions?</h3>

        <form onSubmit={sendEmail}>

          <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              style={inputStyle}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              style={inputStyle}
            />
          </div>

          <textarea
            name="message"
            placeholder="Message"
            required
            rows="6"
            style={inputStyle}
          />

          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) => e.target.style.background = "#4a23c9"}
            onMouseOut={(e) => e.target.style.background = "#5f2eea"}
          >
            SEND MESSAGE
          </button>

        </form>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "6px",
  border: "1px solid #ddd"
};

const buttonStyle = {
  marginTop: "20px",
  padding: "14px 30px",
  borderRadius: "30px",
  border: "none",
  background: "midnightblue",
  color: "beige",
  cursor: "pointer"
};

export default Contact;