import React from "react";
const services = [
  {
    id: 1,
    title: "Web Development",
    description:
      "Building responsive and dynamic websites using modern technologies like React, Node.js, and more.",
  },
  {
    id: 2,
    title: "Frontend Development",
    description:
      "Creating visually appealing and user-friendly interfaces with HTML, CSS, and JavaScript frameworks.",
  },
  {
    id: 3,
    title: "Backend Development",
    description:
      "Developing robust server-side applications and APIs to ensure seamless functionality and performance.",
  },
  {
    id: 4,
    title: "Full-Stack Development",
    description:
      "Combining frontend and backend expertise to deliver complete web solutions from concept to deployment.",
  },
  {
    id: 5,
    title:"Redux and State Management",
    description:"Implementing state management solutions using Redux to enhance application performance and maintainability.",
  },
  {
    id: 6,
   title:"DevOps and Cloud Deployment",
   description:"Implementing DevOps practices and deploying applications on cloud platforms for scalability and reliability.",
  }
];

const Services = () => {
  return (
    <div className="bg-black text-white py-20" id="services">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-gray-800 px-6  pb-6 rounded-lg  hover:shadow-lg transform transition-transform duration-300 hover:scale-105"
            >
              <div className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-linear-to-r from-green-600 to-blue-400">
                {service.id}
              </div>
              <h3 className="mt-2 text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-blue-500">
                {service.title}
              </h3>
              <p className="mt-2 text-gray-300">{service.description}</p>
              <a href="#" className="mt-4 inline-block text-green-400 hover:text-blue-500">Read More</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
