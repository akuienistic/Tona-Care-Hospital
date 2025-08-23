import {
  FaClinicMedical,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaShareAlt,
  FaFacebookF,
  FaTiktok,
} from "react-icons/fa";
import { PhoneIcon } from "@heroicons/react/24/outline";

function Footer() {
  return (
    <footer className="w-full bg-black/90 py-10 mt-10 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {/* Contact Info */}
          <div>
            <h5 className="mb-3 text-lg font-bold flex items-center justify-center gap-2 text-white">
              <FaClinicMedical className="inline-block text-white" /> Tona Care Hospital
            </h5>
            <div className="mb-2 flex items-center justify-center gap-2 text-white">
              <FaMapMarkerAlt className="inline-block text-white" />
              <span>Wolaita Sodo, Ajib Area</span>
              <br />
            </div>{" "}
            <div className="text-white">
              <span>Sodo Town, Ethiopia</span>
            </div>
          </div>
          {/* Contact Details */}
          <div>
            <h5 className="mb-5 text-lg font-bold flex items-center justify-center gap-2 text-white">
              <FaPhone className="inline-block text-blue-white" /> Contact Us
            </h5>
            <div className="mb-2 flex items-center justify-center gap-2 text-white">
              <PhoneIcon className="h-5 w-5 inline-block text-white" />
              <a href="tel:+251 934 464 647" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                +251 934 464 647
              </a>
            </div>
            <div className="mb-5 flex items-center justify-center gap-2 text-white">
              <FaEnvelope className="inline-block text-white" />
              <a
                href="mailto:tonacarehospitalplc@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600"
              >
                tonacarehospitalplc@gmail.com
              </a>
            </div>
          </div>
          {/* Social Media */}
          <div>
            <h5 className="mb-5 text-lg font-bold flex items-center justify-center gap-2 text-white">
              <FaShareAlt className="inline-block text-white" /> Follow Us
            </h5>
            <div className="flex justify-center gap-4 mt-2">
              <a
                href="https://web.facebook.com/people/Tona-care-hospital-%E1%8C%A6%E1%8A%93-%E1%8A%AC%E1%88%AD-%E1%88%86%E1%88%B5%E1%8D%92%E1%89%B3%E1%88%8D/61569576248735/"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-700 text-xl bg-white rounded-full p-2 shadow-md hover:scale-110"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.tiktok.com/@tona.care.hospital"
                aria-label="Tiktok"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-700 text-xl bg-white rounded-full p-2 shadow-md hover:scale-110"
              >
                <FaTiktok />
              </a>
            </div>
          </div>
        </div>
        <hr className="my-8 border-gray-300" />
        <div className="text-center">
          <p className="mb-0 mt-5 text-white text-md">
            &copy; {new Date().getFullYear()} Tona Care Hospital — All rights reserved. Designed & Built by{" "}
            <a
              href="https://www.linkedin.com/in/simon-akuien-atem-710895290/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-bold underline-none transition-colors duration-200"
            >
              {"</ SIMON STAR TECH >"}
            </a>
          </p>
        </div>
      </div>
      <button
        className="fixed rounded-full shadow-lg bg-white text-blue-600 font-bold hover:cursor-pointer flex items-center justify-center"
        style={{ bottom: "40px", right: "40px", width: "48px", height: "48px", zIndex: 9999 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" fill="currentColor" viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="8" fill="white" />
          <path
            d="M8 10.5a.5.5 0 0 1-.5-.5V5.207L5.354 7.354a.5.5 0 1 1-.708-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.207V10a.5.5 0 0 1-.5.5z"
            fill="#2563eb"
          />
        </svg>
      </button>
    </footer>
  );
}

export default Footer;
