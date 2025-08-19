import { FaFacebookF, FaLinkedinIn, FaTiktok } from "react-icons/fa";
const socialLinks = [
  {
    href: "https://web.facebook.com/profile.php?id=61569576248735&sk=photos",
    label: "Facebook",
    icon: <FaFacebookF className="w-7 h-7" />,
  },
  {
    href: "#home",
    label: "LinkedIn",
    icon: <FaLinkedinIn className="w-7 h-7" />,
  },
  {
    href: "https://www.tiktok.com/@tona.care.hospital",
    label: "TikTok",
    icon: <FaTiktok className="w-7 h-7" />,
  },
];

function Home() {
  return (
    <>
      <div
        className="min-h-screen bg-gradient-to-br from-blue-50 via-black to-black-100 flex items-center justify-center px-2 md:px-0 animate-fadein"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div
          className="flex flex-col-reverse md:flex-row items-center md:items-start w-full max-w-5xl shadow-2xl rounded-3xl bg-white backdrop-blur-lg p-6 md:p-12 my-15"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {/* Image Section */}
          <div
            className="flex-1 px-3 mt-8 md:mt-0 flex justify-center items-center md:mr-12"
            data-aos="fade-right"
            data-aos-delay="300"
          >
            <img
              src="Doctors Carrying out Surgery.jpg"
              alt="Doctor and a patient from Gudele Hospital, Juba, South Sudan"
              className="w-full max-w-md h-auto rounded-2xl shadow-lg animate-float hover:cursor-pointer"
              style={{ boxShadow: "0 8px 30px 0 rgba(31, 38, 135, 0.55)" }}
            />
          </div>
          {/* Text Section */}
          <div
            className="flex-1 md:pr-8 flex flex-col justify-center items-center text-center animate-slidein"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 leading-tight drop-shadow-lg">
              Your Health. <span className="text-blue-600">Our Priority</span>
            </h1>
            <p className="text-md md:text-[1.2rem] text-gray-700 mb-8 leading-relaxed font-light">
              You are just a click away from a medical professional. You don't have to be here, just take a few clicks
              and book an appointment.
              <br />
            </p>
            <span className="text-blue-500 mb-3 font-medium text-medium">"Reliable care for your health"</span>
            <div className="py-4 w-full flex flex-col items-center gap-4">
              <a
                href="#our-services"
                className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 transition-all duration-300 text-white border-none outline-none py-3 px-8 rounded-full shadow-lg text-lg font-bold tracking-wide hover:scale-105 mx-auto"
              >
                Explore Our Specialities
              </a>
              <div className="flex gap-4 mt-2 w-full justify-center">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="text-blue-500 hover:text-blue-700 hover:bg-slate-300 transition-colors duration-200 bg-white/70 rounded-full p-2 shadow-md hover:scale-110"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <section
        className="w-full py-12 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-blue-100 via-white to-blue-50"
        id="why-choose-us"
      >
        <div
          className="max-w-5xl mx-auto flex flex-col items-center text-center"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <h2 className="text-2xl md:text-5xl font-bold text-blue-900 mb-3 flex items-center gap-2 animate-fadein">
            <span className="inline-block text-blue-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"
                />
              </svg>
            </span>
            Why Choose Us
          </h2>
          <h1 className="py-5 mb-10 text-medium text-xl text-black text-center">
            Beside the many reasons as to why we stand out, below are the top major benefits of choosing us
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <div
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center animate-slidein hover:cursor-pointer hover:scale-105 transition-transform duration-200"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <span className="text-blue-600 mb-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 11c0-3.866-3.134-7-7-7m14 0c-3.866 0-7 3.134-7 7m0 0c0 3.866 3.134 7 7 7m-14 0c3.866 0 7-3.134 7-7"
                  />
                </svg>
              </span>
              <h3 className="text-2xl mb-5 font-semibold text-blue-800">Expert Medical Team</h3>
              <p className="text-gray-600 text-md leading-relaxed">
                Our doctors and staff are highly qualified, experienced, and dedicated to your well-being.
              </p>
            </div>
            <div
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center animate-slidein hover:cursor-pointer hover:scale-105 transition-transform duration-200"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <span className="text-blue-600 mb-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17v-2a4 4 0 118 0v2m-4 4v-4m0 0V5a2 2 0 10-4 0v8m0 0v4"
                  />
                </svg>
              </span>
              <h3 className="text-2xl mb-5 font-semibold text-blue-800">Personalized Care</h3>
              <p className="text-gray-600 text-md leading-relaxed">
                We tailor our services to meet your unique health needs, ensuring comfort and compassion.
              </p>
            </div>
            <div
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center animate-slidein hover:cursor-pointer hover:scale-105 transition-transform duration-200"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <span className="text-blue-600 mb-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 9V7a5 5 0 00-10 0v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2z"
                  />
                </svg>
              </span>
              <h3 className="text-2xl mb-5 font-semibold text-blue-800">Modern Facilities</h3>
              <p className="text-gray-600 text-md leading-relaxed">
                Our clinic is equipped with advanced technology for accurate diagnosis and effective treatment.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Animations */}
      <style>{`
        @keyframes fadein {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadein { animation: fadein 1.2s cubic-bezier(.4,0,.2,1) both; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        @keyframes slidein {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slidein { animation: slidein 1.2s cubic-bezier(.4,0,.2,1) both; }
        .rounded-4xl { border-radius: 2rem; }
      `}</style>
    </>
  );
}
export default Home;
