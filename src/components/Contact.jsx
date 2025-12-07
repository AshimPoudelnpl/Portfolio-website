import { FaEnvelope, FaPhone, FaMapMarkedAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-black text-white py-20" id="contact">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Me</h2>
        <div className="flex flex-col md:flex-row items-center md:space-x-12">
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-blue-500 mb-4">
              Let's Talk
            </h3>
            <p>
              I'm open to discussing new projects, collaborations, or any
              opportunities. Feel free to reach out!
            </p>

            <div className="mb-4 ">
              <FaEnvelope className="inline-block text-green-400 mr-2" />
              <a href="mailto:ashimpdl7@gmail.com" className="hover:underline">
                ashimpdl7@gmail.com
              </a>
            </div>

            <div className="mb-4">
              <FaPhone className="inline-block text-green-400 mr-2" />
              <span>+9779866938081</span>
            </div>

            <div className="mb-4">
              <FaMapMarkedAlt className="inline-block text-green-400 mr-2" />
              <span>Nepalgunj, Nepal</span>
            </div>
          </div>
          <div className="flex-1 w-full">
            <form className="space-y-4 ">
              <div>
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your Name"
                  className="w-full mt-2 p-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-green-400"
                />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Your Email"
                  className="w-full mt-2 p-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-green-400"
                />
              </div>
              <div>
                <label htmlFor="name">Your Name</label>
                <textarea
                  type="text"
                  rows="5"

                  placeholder="Enter Your Message"
                  className="w-full mt-2 p-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-green-400"
                />
              </div>
              <button className='bg-linear-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full'>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
