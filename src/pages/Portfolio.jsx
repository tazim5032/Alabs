import React, { useState } from 'react';

// Sample Project Data
const projects = [
  {
    id: 1,
    title: 'Enterprise Inventory Management System',
    category: 'Web Development',
    tags: ['React', 'Node.js', 'MongoDB', 'Cloud Services'],
    description: 'A custom full-stack web application designed for real-time tracking and optimization of warehouse inventory across multiple global locations.',
    imageUrl: '/project-ims.jpg', // Placeholder image path
    accent: 'blue',
  },
  {
    id: 2,
    title: 'AI-Powered Chatbot Assistant',
    category: 'AI Solutions',
    tags: ['Python', 'TensorFlow', 'NLP', 'Mobile Apps'],
    description: 'Developed an intelligent chatbot integrated into a mobile application to handle customer support inquiries and route complex issues to human agents.',
    imageUrl: '/project-ai-chat.jpg',
    accent: 'purple',
  },
  {
    id: 3,
    title: 'E-commerce Platform Relaunch',
    category: 'Web Development',
    tags: ['Next.js', 'GraphQL', 'Shopify', 'UI/UX Design'],
    description: 'Re-engineered a high-traffic e-commerce site resulting in a 40% improvement in load speed and a 15% increase in conversion rate.',
    imageUrl: '/project-ecommerce.jpg',
    accent: 'green',
  },
  {
    id: 4,
    title: 'Fleet Management Mobile App',
    category: 'Mobile Apps',
    tags: ['Flutter', 'Firebase', 'Mobile Apps', 'Cloud Services'],
    description: 'A cross-platform mobile app providing GPS tracking, driver behavior monitoring, and maintenance scheduling for large commercial fleets.',
    imageUrl: '/project-fleet.jpg',
    accent: 'indigo',
  },
  {
    id: 5,
    title: 'Interactive Data Dashboard',
    category: 'Web Development',
    tags: ['Vue.js', 'D3.js', 'Data Visualization'],
    description: 'Built a dynamic dashboard to visualize complex business intelligence metrics, enabling executive teams to make faster, data-driven decisions.',
    imageUrl: '/project-dashboard.jpg',
    accent: 'pink',
  },
];

const categories = ['All', 'Web Development', 'Mobile Apps', 'AI Solutions', 'UI/UX Design'];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(project => 
    activeCategory === 'All' || project.category === activeCategory
  );

  const getAccentClass = (accent) => {
    switch (accent) {
      case 'blue': return 'bg-blue-600 dark:bg-blue-400';
      case 'purple': return 'bg-purple-600 dark:bg-purple-400';
      case 'green': return 'bg-green-600 dark:bg-green-400';
      case 'indigo': return 'bg-indigo-600 dark:bg-indigo-400';
      case 'pink': return 'bg-pink-600 dark:bg-pink-400';
      default: return 'bg-gray-500';
    }
  };

  const getBorderClass = (accent) => {
    switch (accent) {
      case 'blue': return 'hover:border-blue-600 dark:hover:border-blue-400';
      case 'purple': return 'hover:border-purple-600 dark:hover:border-purple-400';
      case 'green': return 'hover:border-green-600 dark:hover:border-green-400';
      case 'indigo': return 'hover:border-indigo-600 dark:hover:border-indigo-400';
      case 'pink': return 'hover:border-pink-600 dark:hover:border-pink-400';
      default: return 'hover:border-gray-500';
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our <span className="text-blue-600 dark:text-blue-400">Work</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A selection of innovative projects showcasing our expertise in modern software development and design.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-lg dark:bg-blue-400 dark:text-gray-900'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className={`bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-xl transition-all duration-300 border-b-4 border-transparent ${getBorderClass(project.accent)}`}
            >
              {/* Project Image Placeholder */}
              <div className="h-48 w-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400">
                {/*  - You might replace this with an actual <img> tag pointing to an image! */}
                <span className="text-lg font-medium">Project Visual Placeholder</span>
              </div>
              
              <div className="p-6">
                <div className={`inline-block px-3 py-1 text-xs font-semibold text-white rounded-full mb-3 ${getAccentClass(project.accent)}`}>
                    {project.category}
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                  {project.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="text-xs font-medium px-3 py-1 bg-gray-200 text-gray-700 rounded-full dark:bg-gray-700 dark:text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          
          {filteredProjects.length === 0 && (
              <div className="md:col-span-3 text-center py-10 text-xl text-gray-600 dark:text-gray-400">
                  No projects found in the selected category.
              </div>
          )}
        </div>
        
        {/* Call to Action */}
        <div className="mt-20 text-center">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                Ready to Start Your Project?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                Let's discuss how Ainetic Labs can bring your vision to life.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors duration-200 shadow-md"
            >
              Contact Us Today
            </a>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;