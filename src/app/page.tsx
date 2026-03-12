import type { Metadata } from "next";
import FeaturedProducts from "./components/FeaturedProducts";
import "./home_page.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "WatchVerse | Home",
};

export default function Home() {
  return (
    <>
      <div className="position-relative vh-100 d-flex align-items-center justify-content-center">
        <div
          className="position-absolute top-0 start-0 w-100 h-100 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-black opacity-50"></div>
        </div>

        <div className="position-relative text-center text-white px-3">
          <h1 className="display-4 display-md-3 display-lg-1 font-serif mb-4 fw-bold">
          WatchVerse
          </h1>
          <p className="lead mb-5">
            Where timeless style meets precision. Discover premium watches crafted for every moment and every lifestyle.
          </p>
          <Link href="/collections" className="button-link">
          Explore Our Watch Collection
          </Link>
        </div>
      </div>
      <FeaturedProducts />
    </>
  );
}