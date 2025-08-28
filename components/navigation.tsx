'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false)

  const navigationItems = [
    { name: 'Home', section: 'hero' },
    {
      name: 'About Us',
      section: 'about',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Our Services', section: 'services' },
        { name: 'Our Products', section: 'products' },
        { name: 'Our Team', section: 'team' },
      ],
    },
    { name: 'Our Partners & Clients', section: 'partners' },
    { name: 'Contact Us', section: 'contact' },
  ]

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const toggleAboutDropdown = () => setIsAboutDropdownOpen(!isAboutDropdownOpen)

  const scrollToSection = (section: string) => {
    // Close mobile menu
    setIsMenuOpen(false)
    setIsAboutDropdownOpen(false)
    
    // Find the section element
    const element = document.getElementById(section)
    if (element) {
      // Smooth scroll to the section
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <nav className="bg-white shadow-md border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => scrollToSection('hero')}
              className="cursor-pointer"
            >
              <Image
                src="/brand/Logo.png"
                alt="Agile Insurance Brokers Logo"
                width={163}
                height={120}
                className="w-40 h-30"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigationItems.map((item) => (
                <div key={item.name} className="relative">
                  {item.hasDropdown ? (
                    <div className="relative">
                      <button
                        onClick={toggleAboutDropdown}
                        className="flex items-center space-x-1 text-secondary hover:text-primary transition-colors duration-200 font-medium"
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                          isAboutDropdownOpen ? 'rotate-180' : ''
                        }`} />
                      </button>
                      
                      <AnimatePresence>
                        {isAboutDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 mt-2 w-48 bg-white rounded-cards shadow-lg border border-border py-2 z-50"
                          >
                            {item.dropdownItems?.map((dropdownItem) => (
                              <button
                                key={dropdownItem.name}
                                onClick={() => scrollToSection(dropdownItem.section)}
                                className="block w-full text-left px-4 py-2 text-sm text-secondary hover:bg-muted hover:text-primary transition-colors duration-200"
                              >
                                {dropdownItem.name}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.section)}
                      className="text-secondary hover:text-primary transition-colors duration-200 font-medium"
                    >
                      {item.name}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-secondary hover:text-primary transition-colors duration-200"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-border"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={toggleAboutDropdown}
                        className="w-full text-left px-3 py-2 text-secondary hover:text-primary transition-colors duration-200 font-medium flex items-center justify-between"
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                          isAboutDropdownOpen ? 'rotate-180' : ''
                        }`} />
                      </button>
                      
                      <AnimatePresence>
                        {isAboutDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="pl-6 space-y-1"
                          >
                            {item.dropdownItems?.map((dropdownItem) => (
                              <button
                                key={dropdownItem.name}
                                onClick={() => scrollToSection(dropdownItem.section)}
                                className="block w-full text-left px-3 py-2 text-sm text-secondary hover:text-primary transition-colors duration-200"
                              >
                                {dropdownItem.name}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.section)}
                      className="block w-full text-left px-3 py-2 text-secondary hover:text-primary transition-colors duration-200 font-medium"
                    >
                      {item.name}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navigation
