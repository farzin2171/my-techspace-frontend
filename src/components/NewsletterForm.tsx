import React, { useState, type FormEvent } from 'react';

// Define the component using React.FC
const NewsletterForm: React.FC = () => {
  // Explicitly typing the state variables
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false);

  // Use FormEvent<HTMLFormElement> to correctly type the submit event
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage('Please enter a valid email address.');
      setIsError(true);
      return;
    }

    console.log('Submitting email:', email);
    
    setEmail('');
    setMessage('Thank you for subscribing! Check your inbox.');
    setIsError(false);

    setTimeout(() => setMessage(''), 5000);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-700 rounded-lg shadow-xl">
      <h3 className="text-2xl font-bold mb-3 text-white text-center">Subscribe to Our Newsletter</h3>
      <p className="text-gray-300 mb-6 text-center">Get the latest updates delivered straight to your inbox.</p>
      
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          // Use ChangeEvent<HTMLInputElement> to correctly type the change event
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          required
          className="flex-grow p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
          aria-label="Email address for newsletter"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 shadow-md sm:w-auto w-full"
        >
          Subscribe
        </button>
      </form>

      {message && (
        <p className={`mt-4 text-center font-medium ${isError ? 'text-red-400' : 'text-green-400'}`}>
          {message}
        </p>
      )}
    </div>
  );
};

export default NewsletterForm;