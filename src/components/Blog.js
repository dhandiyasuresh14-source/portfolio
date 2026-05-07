import React from "react";
import blogData from "../data/blogData";
import { Link } from "react-router-dom";
import img1 from "./image/blog1.png";
import img2 from "./image/blog2.png";
import img3 from "./image/blog3.png";

function Blog() {
  return (
    <section id="blog" className="section" style={{ background: "#f4f4f8" }}>
      <div className="container">

        {/* Heading */}
        <h2 style={{
          textAlign: "center",
          fontSize: "44px",
          color: "navy",
          fontWeight: "bold"
        }}>
          I ALSO LIKE TO WRITE
        </h2>

        <p style={{
          textAlign: "center",
          marginBottom: "60px",
          fontSize: "18px"
        }}>
          Check out my latest posts!
        </p>

        {/* Cards */}
        <div className="blog-grid">
  {blogData.map((post) => (
    <div key={post.id} className="blog-card">

      <div className="blog-img">
        <img src={post.img} alt={post.title} />

        <div className="overlay">
          <Link to={`/blog/${post.id}`}>
            <button>READ MORE</button>
          </Link>
        </div>
      </div>
    
      <div className="blog-content">
        <h3>{post.title}</h3>
        <p>{post.desc}</p>
      </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Blog;