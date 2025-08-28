'use client'

import { motion } from 'framer-motion'
import { Shield, Users, Award, Phone, ArrowRight, CheckCircle } from 'lucide-react'
import HeroSlider from '@/components/hero-slider'
import VisionMission from '@/components/vision-mission'
import ContentSection from '@/components/content-section'
import FeaturesSection from '@/components/features-section'
import CTASection from '@/components/cta-section'
import AboutUs from '@/components/about-us'
import PartnersClients from '@/components/partners-clients'
import ContactUs from '@/components/contact-us'

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <section id="hero">
        <HeroSlider />
      </section>

      {/* Vision & Mission Section */}
      <section id="vision-mission">
        <VisionMission />
      </section>

      {/* Features Section */}
      <section id="features">
        <FeaturesSection />
      </section>

      {/* About Us Preview */}
      <section id="about">
        <ContentSection
          title="Why Choose Agile Insurance Brokers?"
          subtitle="Professional expertise meets personalized service"
          content="We are committed to providing our clients with the best insurance solutions tailored to their unique needs. Our team of experienced professionals ensures you get expert advice and comprehensive coverage backed by exceptional service."
          image="/images/hero_slider/1.webp"
          imageAlt="Professional insurance consultation"
          reverse={false}
        />
      </section>

      {/* Services Preview */}
      <section id="services">
        <ContentSection
          title="Our Comprehensive Services"
          subtitle="From risk assessment to claims management"
          content="We offer professional insurance advisory, risk assessment, claims management, and policy reviews. Our services come at NO COST TO YOU and are designed to enhance your risk management strategies while ensuring efficiency and cost savings."
          image="/images/hero_slider/2.webp"
          imageAlt="Insurance services overview"
          reverse={true}
        />
      </section>

      {/* CTA Section */}
      <section id="cta">
        <CTASection />
      </section>

      {/* About Us Full Section */}
      <section id="about-full">
        <AboutUs />
      </section>

      {/* Partners & Clients Section */}
      <section id="partners">
        <PartnersClients />
      </section>

      {/* Contact Us Section */}
      <section id="contact">
        <ContactUs />
      </section>
    </div>
  )
}

export default HomePage
