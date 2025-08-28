'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about-us' },
      { name: 'Our Services', href: '#about-services' },
      { name: 'Our Products', href: '#products' },
      { name: 'Our Team', href: '#team' },
    ],
    services: [
      { name: 'Risk Assessment & Advisory', href: '/about-us/our-services#risk-assessment' },
      { name: 'Claims Management', href: '/about-us/our-services#claims-management' },
      { name: 'Insurance Audits & Policy Reviews', href: '/about-us/our-services#audits' },
      { name: 'Premium Negotiations', href: '/about-us/our-services#premium-negotiations' },
    ],
    support: [
      { name: 'Contact Us', href: '/contact-us' },
      { name: 'Request a Quote', href: '/request-quote' },
      { name: 'FAQs', href: '/faqs' },
      { name: 'Claims', href: '/claims' },
    ],
  }

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'Instagram', href: '#', icon: Instagram },
  ]

  return (
    <footer className="bg-[#73103E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="/brand/footer_logo.jpg"
                alt="Agile Insurance Brokers Logo"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="text-xl font-bold">
                Agile Insurance Brokers
              </span>
            </div>
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              Professional insurance brokerage services in Ghana since 2019. Our brokerage services come at NO COST TO YOU and are designed to enhance your risk management strategies.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-white" />
                <span>+233 244 104 087</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-white" />
                <span>info@agilebrokersgh.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-white" />
                <span>Romick Plaza, Kweku Boi Street, Adenta</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href.replace('#', ''))}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm text-left w-full"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-muted mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2025 Agile Insurance Brokers Ltd. All rights reserved. | Powered by The Geek Toolbox.
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
