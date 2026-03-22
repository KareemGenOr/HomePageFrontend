import HeroSection from '../components/home/HeroSection'
import StatsSection from '../components/home/StatsSection'
import CoursesSection from '../components/home/CoursesSection'
import InstructorsSection from '../components/home/InstructorsSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import EventSection from '../components/home/EventSection'
import CtaSection from '../components/home/CtaSection'
import Footer from '../components/home/Footer'

export default function HomePage() {
  return (
    <main id="home" className="flex min-h-screen flex-col bg-black">
      <HeroSection />
      <div className="gradient-line" />
      <StatsSection />
      <div className="gradient-line" />
      <CoursesSection />
      <div className="gradient-line" />
      <InstructorsSection />
      <div className="gradient-line" />
      <TestimonialsSection />
      <div className="gradient-line" />
      <EventSection />
      <div className="gradient-line" />
      <CtaSection />
      <div className="gradient-line" />
      <Footer />
    </main>
  )
}
