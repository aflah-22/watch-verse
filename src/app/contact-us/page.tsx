import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WatchVerse | Contact",
};

const ContactUs = () => {
  return (
    <div className="pt-5">
      <div className="container py-5">
        <h1 className="display-4 text-center text-primary fw-bolder mb-5">Contact WatchVerse</h1>

        <div className="row g-5">
          <div className="col-md-6">
            <h2 className="h4 mb-4">Get in Touch</h2>
            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  rows={4}
                  className="form-control"
                  placeholder="Tell us which watch you are interested in"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>

          <div className="col-md-6">
            <h2 className="h4 mb-4">Contact Information</h2>
            <div className="mb-4 d-flex">
              <i className="bi bi-geo-alt me-3 fs-4"></i>
              <div>
                <h5 className="mb-1">Visit Us</h5>
                <p className="mb-0">
                  WatchVerse Store
                  <br />
                  Mlappuram, Kerala, India
                </p>
              </div>
            </div>

            <div className="mb-4 d-flex">
              <i className="bi bi-telephone me-3 fs-4"></i>
              <div>
                <h5 className="mb-1">Call Us</h5>
                <p className="mb-0">+91 98765 43210</p>
              </div>
            </div>

            <div className="mb-4 d-flex">
              <i className="bi bi-envelope me-3 fs-4"></i>
              <div>
                <h5 className="mb-1">Email Us</h5>
                <p className="mb-0">support@watchverse.com</p>
              </div>
            </div>

            <div className="mt-4">
              <h5 className="mb-3">Business Hours</h5>
              <ul className="list-unstyled">
                <li>Monday - Friday: 9:00 AM - 7:00 PM</li>
                <li>Saturday: 10:00 AM - 6:00 PM</li>
                <li>Sunday: Closed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;