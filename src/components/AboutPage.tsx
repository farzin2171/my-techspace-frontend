import React from 'react';

const AboutPage: React.FC = () => {
  const skills = [
    { category: 'Backend', items: ['.NET Core', '.NET Framework', 'C#', 'ASP.NET MVC', 'Web API', 'Entity Framework', 'LINQ'] },
    { category: 'Architecture', items: ['Microservices', 'RESTful APIs', 'SOLID Principles', 'Design Patterns', 'Clean Architecture', 'DDD'] },
    { category: 'Database', items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Redis', 'Entity Framework Core', 'Dapper'] },
    { category: 'Cloud & DevOps', items: ['Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'Azure DevOps'] },
    { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    { category: 'Tools & Others', items: ['Visual Studio', 'VS Code', 'Postman', 'Swagger', 'JIRA', 'Agile/Scrum'] }
  ];

  const experience = [
    {
      title: 'Senior .NET Developer',
      company: 'Tech Solutions Inc.',
      period: '2021 - Present',
      location: 'Remote',
      achievements: [
        'Led development of microservices architecture serving 1M+ users, improving system scalability by 300%',
        'Architected and implemented RESTful APIs using .NET Core, reducing response time by 40%',
        'Mentored junior developers and established coding standards and best practices',
        'Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes',
        'Optimized database queries resulting in 50% improvement in application performance'
      ]
    },
    {
      title: '.NET Developer',
      company: 'Digital Innovations Ltd.',
      period: '2018 - 2021',
      location: 'New York, NY',
      achievements: [
        'Developed and maintained enterprise-level applications using ASP.NET MVC and Web API',
        'Collaborated with cross-functional teams to deliver high-quality software solutions',
        'Implemented Entity Framework Core for data access, improving code maintainability',
        'Participated in code reviews and contributed to technical decision-making',
        'Reduced application bugs by 35% through improved testing practices'
      ]
    },
    {
      title: 'Software Developer',
      company: 'StartupHub Technologies',
      period: '2016 - 2018',
      location: 'San Francisco, CA',
      achievements: [
        'Built scalable web applications using C# and .NET Framework',
        'Worked with SQL Server to design and optimize database schemas',
        'Integrated third-party APIs and payment gateways',
        'Contributed to agile development processes and sprint planning'
      ]
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Technology',
      period: '2012 - 2016',
      location: 'Boston, MA'
    }
  ];

  const certifications = [
    'Microsoft Certified: Azure Developer Associate',
    'Microsoft Certified: .NET Developer',
    'AWS Certified Solutions Architect - Associate',
    'Scrum Master Certification (CSM)'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Header Section */}
        <header className="text-center mb-12 lg:mb-16">
          <div className="inline-block p-4 bg-indigo-100 rounded-full mb-6">
            <svg className="w-20 h-20 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Senior .NET Developer passionate about building scalable, high-performance applications
          </p>
        </header>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 mb-12 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
            <div className="flex-shrink-0">
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-6xl font-bold shadow-lg">
                JD
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">John Developer</h2>
              <p className="text-xl text-indigo-600 font-semibold mb-4">Senior .NET Developer</p>
              <p className="text-gray-600 leading-relaxed mb-6">
                With over 8 years of experience in software development, I specialize in building robust, 
                scalable applications using the .NET ecosystem. I'm passionate about clean code, 
                architectural patterns, and mentoring the next generation of developers. My expertise 
                spans from backend development to cloud architecture, always focusing on delivering 
                high-quality solutions that drive business value.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a href="mailto:john.developer@email.com" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email
                </a>
                <a href="https://linkedin.com/in/johndeveloper" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  LinkedIn
                </a>
                <a href="https://github.com/johndeveloper" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <section className="mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 text-center">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-indigo-600 mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 text-center">Professional Experience</h2>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 lg:p-8 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                    <p className="text-xl text-indigo-600 font-semibold mb-2">{exp.company}</p>
                  </div>
                  <div className="text-right lg:text-left lg:ml-4">
                    <p className="text-gray-600 font-medium">{exp.period}</p>
                    <p className="text-gray-500 text-sm">{exp.location}</p>
                  </div>
                </div>
                <ul className="space-y-2 mt-4">
                  {exp.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="flex items-start gap-3 text-gray-700">
                      <svg className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Education */}
          <section className="bg-white rounded-xl shadow-md p-6 lg:p-8 border border-gray-100">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v9M5 13l6.16 3.422a12.083 12.083 0 006.68 0L19 13M5 13l6.16-3.422a12.083 12.083 0 016.68 0L19 13m-6 1v9" />
              </svg>
              Education
            </h2>
            {education.map((edu, index) => (
              <div key={index} className="mb-4 last:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{edu.degree}</h3>
                <p className="text-indigo-600 font-medium mb-1">{edu.institution}</p>
                <p className="text-gray-600">{edu.period} • {edu.location}</p>
              </div>
            ))}
          </section>

          {/* Certifications */}
          <section className="bg-white rounded-xl shadow-md p-6 lg:p-8 border border-gray-100">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Certifications
            </h2>
            <ul className="space-y-3">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">{cert}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl mb-6 opacity-90">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <a 
            href="mailto:john.developer@email.com" 
            className="inline-block px-8 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

