import React from 'react';

const LandingPage = () => {
  return (
    <section className="bg-gray-50 py-20" id="home">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
          Welcome to <span className="text-indigo-600">Architecting the Future on .NET: Scalable, Secure, and Built to Last.</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          As a Full-Stack Architect, I transform complex business challenges into elegant, high-performance software solutions. Specializing in the modern .NET ecosystem (C#, .NET Core), cloud-native deployments, and sophisticated data modeling, I ensure your applications are not just functional, but inherently scalable, maintainable, and resilient.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
          Get Started Now
        </button>
      </div>
    </section>
  );
};

export default LandingPage;