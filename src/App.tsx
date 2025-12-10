import HomePage from './components/HomePage';
import BlogPage from './components/BlogPage';
import BlogPostPage from './components/BlogPostPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import PrivacyPage from './components/PrivacyPage';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import NewsletterForm from './components/NewsletterForm';
import { Routes, Route } from 'react-router-dom';

function App() {

  return (
   <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
      <Routes>
      {/* Route for the Home page */}
      <Route path="/" element={<HomePage />} />
      
      {/* Route for the blog list */}
      <Route path="/blog" element={<BlogPage />} />
      
      {/* Route for the individual post page */}
      {/* The `:slug` part tells React Router to capture the URL segment 
          and make it available via the useParams hook. */}
      <Route path="/post/:slug" element={<BlogPostPage />} />
      
      {/* Route for the About page */}
      <Route path="/about" element={<AboutPage />} />
      
      {/* Route for the Contact page */}
      <Route path="/contact" element={<ContactPage />} />
      
      {/* Authentication Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Protected Routes - Only accessible to logged-in users */}
      <Route 
        path="/privacy" 
        element={
          <ProtectedRoute>
            <PrivacyPage />
          </ProtectedRoute>
        } 
      />
      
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
