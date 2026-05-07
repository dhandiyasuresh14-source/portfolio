import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import blogData from "./data/blogData";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";

function BlogDetail() {
  const { id } = useParams();

  // ✅ SINGLE SOURCE OF TRUTH
  const post = blogData.find((b) => String(b.id) === id);
  const currentIndex = blogData.findIndex((b) => String(b.id) === id);

  const prevPost = blogData[currentIndex - 1];
  const nextPost = blogData[currentIndex + 1];

  useEffect(() => {
  const elements = document.querySelectorAll(".fade-slide, .fade-left, .fade-right");

  // ❗ reset first
  elements.forEach((el) => el.classList.remove("show"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}, [id]); 

useEffect(() => {
  window.scrollTo(0, 0);
}, [id]);

  if (!post) return <h2 style={{ textAlign: "center" }}>Post not found</h2>;

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div
        style={{
          position: "relative",
          height: "60vh",
          backgroundImage: `url(${post.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.5)"
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            color: "beige",
            textAlign: "center",
            width: "90%",
            maxWidth: "800px",
            fontWeight:"bold",
          }}
        >
          <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
            {post.title}
          </h1>

          <p style={{ opacity: 0.8 }}>
            By {post.author} • {post.date}
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <section style={{ background: "#F5F5F5", padding: "60px 20px" }}>
        <div
          className="fade-slide"
          style={{
            maxWidth: "800px",
            margin: "auto",
            background: "#F8F8FF",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
          }}
        >
          {/* Description */}
          <p style={{ fontSize: "18px", color: "#555", lineHeight: "1.8" }}>
            {post.desc}
          </p>

          {/* Dynamic Content */}
          <div>
            {post.content.map((item, i) => {
              if (item.type === "heading") {
                return (
                  <h2 key={i} style={{ marginTop: "30px", fontSize: "24px" }}>
                    {item.text}
                  </h2>
                );
              }

              if (item.type === "paragraph") {
                return (
                  <p key={i} style={{ marginTop: "15px", lineHeight: "1.8", color: "#555" }}>
                    {item.text}
                  </p>
                );
              }

              if (item.type === "code") {
                return (
                  <pre key={i} style={{
                    background: "#1e1e2f",
                    color: "#fff",
                    padding: "20px",
                    borderRadius: "10px",
                    marginTop: "20px",
                    overflowX: "auto"
                  }}>
                    <code>{item.code}</code>
                  </pre>
                );
              }

              return null;
            })}
          </div>

          {/* TAGS */}
          <div style={{ marginTop: "30px" }}>
            {post.tags.map((tag, i) => (
              <span key={i} style={{
                padding: "6px 12px",
                background: "#eee",
                marginRight: "10px",
                borderRadius: "20px",
                fontSize: "12px"
              }}>
                {tag}
              </span>
            ))}
          </div>

          {/* AUTHOR */}
          <div
            className="fade-slide"
            style={{
              marginTop: "50px",
              display: "flex",
              gap: "20px",
              alignItems: "center",
              borderTop: "1px solid #eee",
              paddingTop: "20px",
              fontWeight:"bold"
            }}
          >
            <img
              src={post.authorImg}
              alt="author"
              style={{ width: "70px", borderRadius: "50%" }}
            />

            <div>
              <h4>{post.author}</h4>
              <p style={{ color: "#666", fontSize: "14px" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit...
              </p>
            </div>
          </div>

          {/* PREV / NEXT */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "50px",
              maxWidth: "700px",
              marginLeft: "auto",
              marginRight: "auto"
            }}
          >
            {prevPost && (
              <Link to={`/blog/${prevPost.id}`} style={{ textDecoration: "none", color: "#000" }}>
                <div className="fade-left">
                  <span style={{ fontSize: "36px" }}>←</span>
                  <h1 style={{ fontSize: "26px" }}>Previous</h1>
                </div>
              </Link>
            )}

            {nextPost && (
              <Link to={`/blog/${nextPost.id}`} style={{ textDecoration: "none", color: "#000" }}>
                <div className="fade-right" style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "36px" }}>→</span>
                  <h1 style={{ fontSize: "26px" }}>Next</h1>
                </div>
              </Link>
            )}
          </div>

        </div>
      </section>

      <Contact />
      <MapSection />
      <Footer />
    </>
  );
}

export default BlogDetail;