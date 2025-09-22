// App.js
// import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './components/LanguageProvider'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Articles from './pages/Articles'
import Videos from './pages/Videos'
import Community from './pages/Community'
import About from './pages/About'
import Contact from './pages/Contact'
import Blog from './pages/Blog'

// Komponenti rahisi ya kuhakikisha kila kitu kinafanya kazi
const AppContent = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/community" element={<Community />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}