import React, { useEffect } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Experience from './components/Experience';
import TechStack from './components/TechStack';
import Learning from './components/Learning';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import { setupScrollObserver } from './utils/scrollObserver';
import './styles/global.css';

function App() {
  useEffect(() => {
    document.title = "Shivansh Chandravanshi | Software Developer";
    setupScrollObserver();
  }, []);

  return (
    <div className="app">
      <Header />
      <main>
        <Home />
        <Experience />
        <TechStack />
        <Learning />
      </main>
      <Chatbot />
      <Footer />
    </div>
  );
}

export default App;