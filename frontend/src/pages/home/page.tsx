import { useState, useEffect } from 'react'
import Navbar from '../../components/feature/Navbar'
import Footer from '../../components/feature/Footer'
import HeroSection from './components/HeroSection'
import HeroCardsSection from './components/HeroCardsSection'
import LiveTickerSection from './components/LiveTickerSection'
import StatsCounterSection from './components/StatsCounterSection'
import MatchCarousel from './components/MatchCarousel'
import RankingSection from './components/RankingSection'
import CTASection from './components/CTASection'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      {loading && (
        <div className="loading-screen">
          <div className="flex flex-col items-center gap-6">
            <div className="loading-ball w-24 h-24 relative">
              <div className="absolute inset-0 rounded-full"
                style={{ backgroundImage: 'radial-gradient(circle at 35% 35%, #ffffff, #e0e0e0 50%, #b0b0b0 100%)' }}>
                <div className="absolute inset-0 rounded-full"
                  style={{ background: 'radial-gradient(circle at 50% 50%, transparent 25%, rgba(0,0,0,0.5) 25%, rgba(0,0,0,0.5) 28%, transparent 28%)' }}>
                </div>
              </div>
            </div>
            <span className="font-display text-3xl text-white tracking-wider animate-pulse">
              MUNDIAL<span className="text-primary-500">PREDICTOR</span>
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-2 h-2 rounded-full bg-primary-500 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        </div>
      )}

      <Navbar />
      <main>
        <HeroSection />
        <HeroCardsSection />
        <LiveTickerSection />
        <StatsCounterSection />
        <MatchCarousel />
        <RankingSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}