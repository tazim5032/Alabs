import React from "react";

const Careers = () => {
  // Define contact and social media information
  const careersEmail = "aineticlabs@gmail.com";
  const facebookUrl = "https://www.facebook.com/profile.php?id=61582511668714";

  return (
    <section id="careers" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Join <span className="text-blue-600 dark:text-blue-400">Our Team</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Build the future of digital solutions with Ainetic Labs. We hire talented, remote-first innovators.
          </p>
        </div>

        {/* Why Join Us */}
        <div className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-xl shadow-xl mb-20">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Why Work at Ainetic Labs?
            </h3>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                
                {/* Value 1: Remote Flexibility */}
                <div className="space-y-3">
                    <span className="inline-block p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                    </span>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Remote Flexibility</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Work from anywhere with a culture built around asynchronous collaboration and trust.</p>
                </div>

                {/* Value 2: Growth & Learning */}
                <div className="space-y-3">
                    <span className="inline-block p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.5v11M15.5 10l-2 2-2-2M18 10l3-3m-9 3l-3-3m0 0l-3 3"/></svg>
                    </span>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Growth & Learning</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Access to cutting-edge tech and opportunities for continuous skill development and mastery.</p>
                </div>

                {/* Value 3: Impactful Projects */}
                <div className="space-y-3">
                    <span className="inline-block p-3 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                    </span>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Impactful Projects</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Work on diverse, challenging projects that directly impact client success and business transformation.</p>
                </div>
            </div>
        </div>

        {/* No Current Openings Section */}
        <div className="text-center bg-white dark:bg-gray-800 p-10 md:p-16 rounded-xl shadow-2xl">
            <svg className="w-16 h-16 mx-auto mb-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                No Openings Available Right Now
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-8">
                We are currently not hiring for any specific roles, but we are always interested in connecting with exceptional talent.
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                
                {/* 1. Follow on Facebook */}
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-gray-900"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Keep Eye on Our Facebook
                </a>

                {/* 2. General Application - Uses the correct email */}
                <a
                  href={`mailto:${careersEmail}?subject=General%20Application%20for%20Future%20Roles`}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-200"
                >
                  Submit General Application
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-4l-4 4m0 0l4 4m-4-4h8"/></svg>
                </a>
            </div>

            <p className="mt-6 text-sm text-gray-500 dark:text-gray-500">
                You can send your resume to **{careersEmail}** for future consideration!
            </p>
        </div>
        
      </div>
    </section>
  );
};

export default Careers;