import BlogPage from './components/BlogPage';
import BlogPostPage from './components/BlogPostPage';
import Header from './components/Header';
import NewsletterForm from './components/NewsletterForm';
import { Routes, Route } from 'react-router-dom';

function App() {

  return (
   <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
      <Routes>
      {/* Route for the blog list (Home) */}
      <Route path="/" element={<BlogPage />} />
      
      {/* Route for the individual post page */}
      {/* The `:slug` part tells React Router to capture the URL segment 
          and make it available via the useParams hook. */}
      <Route path="/post/:slug" element={<BlogPostPage />} />
      
      {/* Optional: Add a catch-all for 404 pages */}
      <Route path="*" element={<div>404 Not Found</div>} /> 
    </Routes>
      </main>
      <footer className="bg-gray-800 p-8 text-white">
        <NewsletterForm />
        <p className="text-center mt-4 text-sm">© 2024 My Simple Website</p>
      </footer>
    </div>
  )
}

export default App
