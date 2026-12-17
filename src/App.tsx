import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './views/Home';
import About from './views/About';
import Login from './views/Login';
import Signup from './views/Signup';
import Privacy from './views/Privacy';
import Blog from './views/Blog';
import Contact from './views/Contact';
import Cookies from './views/Cookies';
import Terms from './views/Terms';

import FAQs from './views/Faqs';


import Accessanduse from './views/InstantOffer';
import Team from './views/Teams';

import Make2D from './views/Features/Make2D';
import Make3D from './views/Features/Make3D';
import CodeOptimizer2D from './views/Features/CodeOptimizer2D';
import CodeOptimizer3D from './views/Features/CodeOptimizer3D';
import GamePosterGenerator from './views/Features/GamePosterGenerator';
import Services from './views/Services';
import Media from './views/AuctionsOverview';
import Footer from './components/Layout/Footer';
import Invest from './views/Invest';
import InstantOffer from './views/InstantOffer';
import AuctionsOverview from './views/AuctionsOverview';
import Pricing from './views/Pricing';




function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/how-it-works" element={<About />} />
                
                <Route path="/blogs" element={<Blog />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/media" element={<Media />} />
                <Route path="/invest" element={<Invest />} />
                <Route path="/selling-royalties" element={<Invest />} />
             
                <Route path="/company-news" element={<Privacy />} />

                <Route path="/instantoffer" element={<InstantOffer />} />
                <Route path="/get-funding" element={<InstantOffer />} />
                <Route path="/listings" element={<AuctionsOverview   />} />

                
                
                <Route path="/contact-us" element={<Contact />} />
                <Route path="/contactus" element={<Contact />} />
                <Route path="/contact" element={<Contact />} />
             
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/faq" element={<FAQs />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/careers" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="/teammembers" element={<Team />} />
               
                <Route path="/listings#browse" element={<Services />} />
                <Route path="/services" element={<Services />} />
             
                <Route path="/2dgames" element={<Make2D />} />
                <Route path="/3dgames" element={<Make3D />} />
                <Route path="/refine2dgames" element={<CodeOptimizer2D />} />
                <Route path="/refine3dgames" element={<CodeOptimizer3D />} />
                <Route path="/gamecovers" element={<GamePosterGenerator />} />
                
                
                <Route path="/get-a-free-valuation" element={<Pricing />} />
                <Route path="/pricing" element={<Pricing />} />
               
               
             
                
               
                {/* <Route path="/teams" element={ <ProtectedRoute> <JoinTeams/> </ProtectedRoute>} /> */}

    
    




            
                

                </Routes>
            </main>
            <Footer/>
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;