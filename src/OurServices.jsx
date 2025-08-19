import { FaUserMd, FaBone, FaLungs, FaBaby, FaProcedures, FaBrain, FaFlask, FaXRay } from "react-icons/fa";

function OurServices() {
  const services = [
    {
      title: "Advanced Surgery",
      desc: "Our surgical team specializes in advanced surgical procedures, utilizing the latest techniques and technologies to ensure the best possible outcomes for our patients.",
      img: "/AdvancedSurg.png",
      icon: <FaUserMd className="text-blue-500" />,
    },
    {
      title: "Orthopedic Surgery",
      desc: "offers expert orthopedic care, specializing in the diagnosis and treatment of bone, joint, and muscle conditions. Ranging from fractures to chronic pains",
      img: "/Orthopedicsurg.jpg",
      icon: <FaBone className="text-blue-500" />,
    },
    {
      title: "Internal Medicine",
      desc: "Our Internal Medicine department provides comprehensive care for adult patients, focusing on the prevention, diagnosis, and treatment of a wide range of illnesses.",
      img: "/InternalMed.png.webp",
      icon: <FaLungs className="text-blue-500" />,
    },
    {
      title: "Paediatrics",
      desc: "At Tona Care Hospital, our Pediatrics unit provides compassionate care for children from infancy through adolescence, focusing on growth, development, and the treatment of childhood illnesses.",
      img: "/Ped.webp",
      icon: <FaBaby className="text-blue-500" />,
    },
    {
      title: "Urology Surgery",
      desc: "Tona Care Hospital also provides specialized surgical care for urinary tract and male reproductive health, offering advanced procedures to restore function and improve quality of life.",
      img: "/Urologysurg.webp",
      icon: <FaProcedures className="text-blue-500" />,
    },
    {
      title: "Neurosurgery",
      desc: "Our Neuro Surgeons deliver advanced neurosurgical care for disorders of the brain, spine, and nervous system, combining expertise and technology to achieve the best outcomes.",
      img: "/Neurosurg.jpg",
      icon: <FaBrain className="text-blue-500" />,
    },
    {
      title: "Maternal & Child Health",
      desc: "We supports mothers and children with comprehensive care from prenatal services and safe deliveries to postnatal support and child wellness.",
      img: "/Maternalchild.jpg",
      icon: <FaBaby className="text-blue-500" />,
    },
    {
      title: "Radiology",
      desc: "Our radiology department offers advanced imaging services, including X-rays, CT scans, and MRIs, to assist in the diagnosis and treatment of various medical conditions.",
      img: "/Radiology.jpg",
      icon: <FaXRay className="text-blue-500" />,
    },
    {
      title: "Laboratory & Blood Services",
      desc: "Our laboratory team provides a wide range of diagnostic tests and services, ensuring accurate and timely results for your healthcare needs.",
      img: "/Laboratoryblood.jpg",
      icon: <FaFlask className="text-blue-500" />,
    },
  ];

  return (
    <section
      id="our-services"
      className="relative w-full bg-gradient-to-br from-blue-50 via-white to-blue-100 py-12 px-4 md:px-8 lg:px-16"
      data-aos="fade-up"
      data-aos-delay="100"
      data-aos-duration="350"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-10" data-aos="fade-down" data-aos-delay="200">
          <h1 className="text-3xl md:text-5xl font-extrabold text-blue-900 mb-5 flex items-center gap-2">
            <i className="fas fa-stethoscope color-blue-600"></i>
            THE SERVICES WE OFFER
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-1xl mx-auto">
            At Tona Care Hospital, we offer comprehensive healthcare services delivered by our team of experienced
            medical personnel. Our patient-centered approach ensures personalized care tailored to your unique health
            needs, all in a comfortable and compassionate environment.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 hover:cursor-pointer">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center p-6 relative group"
              data-aos="fade-up"
              data-aos-delay={150 + idx * 100}
              data-aos-duration="600"
            >
              <div className="w-full flex justify-center mb-4">
                <img
                  src={service.img}
                  alt={service.title}
                  loading="lazy"
                  className="rounded-xl object-cover w-full h-48 sm:h-56 md:h-60 lg:h-64 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h5 className="text-xl font-bold text-blue-800 flex items-center gap-2 mb-2">
                {service.icon}
                {service.title}
              </h5>
              <p className="text-gray-600 text-base text-center">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurServices;
