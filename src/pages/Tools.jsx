import React from 'react';

// Define the technology stacks
const techStacks = [
  {
    category: 'Frontend & UI/UX',
    tools: [
      { name: 'React', icon: 'react', description: 'JavaScript library for building user interfaces.' },
      { name: 'Next.js', icon: 'nextjs', description: 'The React framework for production.' },
      { name: 'Vue.js', icon: 'vue', description: 'The progressive framework for building user interfaces.' },
      { name: 'Tailwind CSS', icon: 'tailwind', description: 'A utility-first CSS framework.' },
      { name: 'Figma', icon: 'figma', description: 'Collaborative interface design tool.' },
    ],
  },
  {
    category: 'Backend & Databases',
    tools: [
      { name: 'Node.js', icon: 'node', description: 'JavaScript runtime built on Chrome\'s V8 engine.' },
      { name: 'Python', icon: 'python', description: 'Versatile language for backend and AI/ML.' },
      { name: 'Express.js', icon: 'express', description: 'Minimalist web framework for Node.js.' },
      { name: 'PostgreSQL', icon: 'postgresql', description: 'Powerful, open source object-relational database.' },
      { name: 'MongoDB', icon: 'mongodb', description: 'NoSQL document database.' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    tools: [
      { name: 'AWS', icon: 'aws', description: 'Amazon Web Services, providing cloud infrastructure.' },
      { name: 'Docker', icon: 'docker', description: 'Platform for developing, shipping, and running applications.' },
      { name: 'Kubernetes', icon: 'kubernetes', description: 'System for automating deployment and management.' },
      { name: 'Git', icon: 'git', description: 'Distributed version control system.' },
      { name: 'Netlify', icon: 'netlify', description: 'Platform for web hosting and serverless functions.' },
    ],
  },
  {
    category: 'Mobile & AI/ML',
    tools: [
      { name: 'Flutter', icon: 'flutter', description: 'UI toolkit for building natively compiled applications.' },
      { name: 'React Native', icon: 'react-native', description: 'Framework for building native apps using React.' },
      { name: 'TensorFlow', icon: 'tensorflow', description: 'End-to-end open source platform for machine learning.' },
      { name: 'GPT/LLMs', icon: 'ai', description: 'Integration of large language models for specialized tasks.' },
    ],
  },
];

// Helper function to return simple icon placeholders (Replace with actual SVG/Image imports later)
const getIcon = (iconName) => {
  const baseClass = "w-10 h-10 mb-3";
  switch (iconName) {
    case 'react': return <svg className={`${baseClass} text-blue-400`} fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>;
    case 'nextjs': return <svg className={`${baseClass} text-gray-900 dark:text-white`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm-1 15h2v-6h-2z"/></svg>;
    case 'vue': return <svg className={`${baseClass} text-green-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L.9 22h22.2L12 2zm0 4.1L18.9 19H5.1L12 4.1z"/></svg>;
    case 'tailwind': return <svg className={`${baseClass} text-cyan-400`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V7h2v8z"/></svg>;
    case 'figma': return <svg className={`${baseClass} text-pink-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M5.5 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM18.5 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM12 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM5.5 19.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM12 19.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/></svg>;
    case 'node': return <svg className={`${baseClass} text-green-700`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V7h2v8z"/></svg>;
    case 'python': return <svg className={`${baseClass} text-yellow-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'express': return <svg className={`${baseClass} text-gray-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-4 15h8v-2h-8v2zm0-4h8V7h-8v6z"/></svg>;
    case 'postgresql': return <svg className={`${baseClass} text-indigo-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'mongodb': return <svg className={`${baseClass} text-green-600`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'aws': return <svg className={`${baseClass} text-orange-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V7h2v8z"/></svg>;
    case 'docker': return <svg className={`${baseClass} text-blue-700`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'kubernetes': return <svg className={`${baseClass} text-blue-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V7h2v8z"/></svg>;
    case 'git': return <svg className={`${baseClass} text-red-600`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'netlify': return <svg className={`${baseClass} text-teal-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'flutter': return <svg className={`${baseClass} text-cyan-600`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'react-native': return <svg className={`${baseClass} text-blue-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'tensorflow': return <svg className={`${baseClass} text-orange-600`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
    case 'ai': return <svg className={`${baseClass} text-purple-500`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm-2 15h4V7h-4z"/></svg>;
    default: return <svg className={`${baseClass} text-gray-400`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>;
  }
};

const Tools = () => {
  return (
    <section id="tools" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our <span className="text-blue-600 dark:text-blue-400">Tech Stack</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We utilize modern, scalable, and powerful tools to deliver exceptional digital products.
          </p>
        </div>

        {/* Tech Categories Grid */}
        <div className="space-y-16">
          {techStacks.map((stack) => (
            <div key={stack.category}>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white border-b-2 border-blue-600/50 dark:border-blue-400/50 pb-3 mb-8">
                {stack.category}
              </h3>

              {/* Tools Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
                {stack.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100 dark:border-gray-800"
                  >
                    {/* Icon placeholder (replace with actual SVGs or Image components) */}
                    {getIcon(tool.icon)}
                    
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {tool.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA for consultation */}
        <div className="mt-20 text-center bg-blue-600 dark:bg-blue-700 text-white p-10 rounded-xl shadow-2xl">
            <h3 className="text-3xl font-bold mb-3">
                Need a Custom Tech Solution?
            </h3>
            <p className="text-lg mb-6">
                Our experts select and combine the best tools to meet your unique business goals.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-md"
            >
              Start a Conversation
            </a>
        </div>
      </div>
    </section>
  );
};

export default Tools;