import { useState } from 'react'
import Header from './components/Header'
import MobileNav from './components/MobileNav'
import HeroSection from './components/HeroSection'
import DonateForm from './components/DonateForm'
import RequestForm from './components/RequestForm'
import CentersList from './components/CentersList'
import AboutSection from './components/AboutSection'
import StatsSection from './components/StatsSection'
import Footer from './components/Footer'

export default function App() {
  const [activeTab, setActiveTab] = useState('donate')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto p-4">
        <HeroSection setActiveTab={setActiveTab} />
        
        {activeTab === 'donate' && <DonateForm />}
        {activeTab === 'request' && <RequestForm />}
        {activeTab === 'centers' && <CentersList />}
        {activeTab === 'about' && <AboutSection />}
        
        <StatsSection />
      </main>
      
      <Footer setActiveTab={setActiveTab} />
    </div>
  )
}