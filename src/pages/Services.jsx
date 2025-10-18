import React from "react";

const Services = () => {
  // Define your service offerings
  const services = [
    {
      icon: (
        // Mobile App Development Icon (Smartphone)
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Custom Mobile Applications",
      description:
        "We build high-performance, native and cross-platform mobile apps for iOS and Android, focusing on seamless user experience.",
    },
    {
      icon: (
        // Web Development Icon (Code Brackets)
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
      title: "Full-Stack Web Development",
      description:
        "From sleek front-end interfaces to robust back-end systems, we deliver scalable and modern web applications (React, Node, etc.).",
    },
    {
      icon: (
        // Cloud/Infrastructure Icon (Server)
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
          />
        </svg>
      ),
      title: "Cloud & DevOps Solutions",
      description:
        "Modernize your infrastructure with secure cloud migration, continuous integration/delivery (CI/CD), and scalable hosting strategies.",
    },
    {
      icon: (
        // E-commerce Icon (Shopping Cart)
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      title: "E-commerce Development",
      description:
        "Create powerful, conversion-optimized online stores using platforms like Shopify, WooCommerce, or custom headless solutions.",
    },
    {
      icon: (
        // UI/UX Design Icon (Palette)
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM16 12h2m-2 0h-2m2 0l-1 9-3-9"
          />
        </svg>
      ),
      title: "UI/UX Design & Prototyping",
      description:
        "Our designers craft beautiful, intuitive, and accessible user interfaces that solve real-world problems and delight your customers.",
    },
    {
      icon: (
        // Consulting Icon (Lightbulb/Idea)
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      title: "Technical Consulting & Strategy",
      description:
        "Expert guidance on tech stack selection, product roadmap planning, and digital transformation for your business.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our <span className="text-blue-600 dark:text-blue-400">Services</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Comprehensive digital solutions built for scalability, performance, and user engagement.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-xl transition-transform duration-300 hover:scale-[1.02]"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                {service.icon}
              </div>
              
              <h4 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                {service.description}
              </p>
              
              {/* Optional: Add a "Learn More" link here if needed */}
              {/* <a href="#" className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
                Learn More
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a> */}
            </div>
          ))}
        </div>
        
        {/* Call to Action Bar */}
        <div className="mt-20 p-8 bg-blue-600 dark:bg-blue-800 rounded-xl text-center shadow-lg">
            <h3 className="text-3xl font-bold text-white mb-3">
                Ready to Start Your Project?
            </h3>
            <p className="text-blue-100 dark:text-blue-200 mb-6">
                Reach out today to discuss your vision for web and application development.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-white hover:bg-gray-100 text-blue-600 dark:text-blue-800 font-bold rounded-lg transition-colors duration-200 shadow-md"
            >
              Get a Free Quote
            </a>
        </div>
      </div>
    </section>
  );
};

export default Services;