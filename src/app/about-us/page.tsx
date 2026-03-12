import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WatchVerse | About",
};

const AboutUs = () => {
  return (
    <div className="text-white">
      <div className="position-relative" style={{ height: "24rem" }}>
        <div
          className="position-absolute top-0 start-0 w-100 h-100 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1523170335258-f5ed11844a49")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-black opacity-50"></div>
        </div>
        <div className="position-relative d-flex align-items-center justify-content-center h-100">
          <h1 className="display-4 fw-bold text-primary">About WatchVerse</h1>
        </div>
      </div>

      <div className="container py-5">
        <div className="mx-auto" style={{ maxWidth: "800px" }}>
          <p className="fs-5 lh-lg mb-4">
            Since its inception, WatchVerse has been dedicated to bringing
            together style, precision, and innovation in the world of watches.
            As a trusted destination for watch enthusiasts, we take pride in
            offering an exceptional collection that reflects the beauty of
            timeless craftsmanship and modern design.
          </p>

          <h2 className="h3 fw-bold mb-4">Our Vision</h2>
          <p className="mb-4">
            At WatchVerse, we believe a watch is more than just a way to tell
            time — it is a statement of personality and style. Our vision is to
            connect every customer with a watch that perfectly complements their
            lifestyle, whether it is classic, sporty, or modern.
          </p>

          <div className="row g-4 mt-4">
            <div className="col-md-6">
              <h3 className="h5 fw-bold mb-3">Craftsmanship</h3>
              <p>
                Every watch featured at WatchVerse represents precision
                engineering and elegant design. From luxury timepieces to
                everyday watches, each piece showcases the artistry and
                innovation that define modern watchmaking.
              </p>
            </div>
            <div className="col-md-6">
              <h3 className="h5 fw-bold mb-3">Customer Experience</h3>
              <p>
                We are committed to delivering a seamless shopping experience,
                from discovering the perfect watch to enjoying reliable support
                after purchase. Our goal is to ensure every customer feels
                confident and inspired by their choice.
              </p>
            </div>
          </div>

          <h2 className="h3 fw-bold mt-5 mb-4">Why Choose Us?</h2>
          <p>
            WatchVerse is your gateway to a world of premium watches. Explore
            our curated collection of elegant, sporty, and smart timepieces,
            discover the latest trends in watch technology, and find the perfect
            watch that matches your style and every moment of your life.
          </p>
        </div>
        <div className="container py-5">
          <div className="mx-auto" style={{ maxWidth: "800px" }}>
            {/* Existing content */}
            <p className="fs-5 lh-lg mb-4">
              Since its inception, WatchVerse has been known for quality,
              elegance, and innovation in the world of watches. As a trusted
              destination for watch lovers, we aim to deliver an outstanding
              collection that reflects timeless style and precision.
            </p>
            {/* More content... */}
          </div>
          <div className="text-center mt-5">
            <p className="text-muted">
              This WatchVerse store is brought to you by Mohammed Aflah UP.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;