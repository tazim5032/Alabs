import React from 'react';

// Sample Project Data
const projectsData = [
  {
    id: 1,
    title: 'Custom ERP Dashboard',
    description: 'Designed and implemented a real-time Enterprise Resource Planning dashboard to unify operations, resulting in a 25% efficiency gain.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Redux'],
    status: 'Completed',
  },
  {
    id: 2,
    title: 'AI-Powered Document Classifier',
    description: 'Developed a machine learning model to automatically categorize and route incoming customer documents with 98% accuracy.',
    tech: ['Python', 'TensorFlow', 'AWS Sagemaker', 'Flask'],
    status: 'Deployed',
  },
  {
    id: 3,
    title: 'Cross-Platform Mobile App',
    description: 'Built a native-feeling mobile application for both iOS and Android to manage field service requests and asset tracking.',
    tech: ['Flutter', 'Firebase', 'REST API', 'Dart'],
    status: 'In Production',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Showcased Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A glimpse into the diverse, high-impact solutions built by Ainetic Labs.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-600 dark:border-blue-400"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-base">
                {project.description}
              </p>
              
              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs font-medium px-3 py-1 bg-blue-100 text-blue-800 rounded-full dark:bg-blue-900/30 dark:text-blue-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Status Badge */}
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                    project.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                    project.status === 'In Production' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                }`}>
                  Status: {project.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;