'use client'

import { motion } from 'framer-motion'
import { Building2, Users, Award, ArrowRight, CheckCircle, Shield, Car, Heart, GraduationCap, Leaf, Printer, Banknote, Droplets, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/reui/button'
import { Card, CardContent } from '@/components/ui/reui/card'

const PartnersClients = () => {

  const partners = [
    {
      name: 'Ghana Police Service',
      description: 'Official insurance partner providing comprehensive coverage for law enforcement personnel.',
      logo: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Ghana Fire Service',
      description: 'Trusted partner for fire safety and emergency response insurance solutions.',
      logo: Shield,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      name: 'State Transport Company',
      description: 'Transportation and logistics insurance partner.',
      logo: Car,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      name: 'Driver and Vehicle Licensing Authority (DVLA)',
      description: 'Vehicle licensing and insurance partner ensuring compliance and coverage.',
      logo: Shield,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const clientSectors = [
    {
      category: 'Construction/Civil Engineering',
      companies: ['ZDI Limited', 'Providence Ltd'],
      icon: Building2,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Banknote,
      category: 'Banking & Finance',
      companies: ['Fiaseman Rural Bank Plc'],
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Printer,
      category: 'Printing & Publishing',
      companies: ['Ideaz Printhouse Limited'],
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Car,
      category: 'Car Rentals',
      companies: ['Dzakay Car Rentals', 'Jeken Car Rentals', 'Oliver Car Rentals'],
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Heart,
      category: 'Health/Pharmaceuticals',
      companies: ['Royale E&E Medicals Ltd', 'Barnor Hospital', 'Mediport Fertility'],
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Droplets,
      category: 'Oil & Gas',
      companies: ['Magnify Petroleum Ltd', 'Energy Links Ltd'],
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: GraduationCap,
      category: 'Education',
      companies: ['Country Int School', 'Goshen Community School'],
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Leaf,
      category: 'NGOs',
      companies: ['Rainforest Alliance'],
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        {/* CSS-only Parallax Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url(/images/banners/Banner2_0.webp)',
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
        />
        
        {/* Dark Overlay for Better Text Readability */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Our Partners & Clients
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Building strong relationships with trusted partners and delivering exceptional service to our valued clients across Ghana.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              Our Partners
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We collaborate with all registered insurance companies in Ghana and maintain strong relationships with key institutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex items-center justify-center w-16 h-16 ${partner.bgColor} rounded-full mb-4`}>
                      <partner.logo className={`w-8 h-8 ${partner.color}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-secondary mb-2">
                      {partner.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {partner.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Sectors Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              Some Major Clients
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Since our inception, we have successfully provided top-tier broking services across various sectors of the Ghanaian economy.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clientSectors.map((sector, index) => (
              <motion.div
                key={sector.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 ${sector.bgColor} rounded-full mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <sector.icon className={`w-8 h-8 ${sector.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-secondary mb-4">
                      {sector.category}
                    </h3>
                    <ul className="space-y-2">
                      {sector.companies.map((company, companyIndex) => (
                        <li key={companyIndex} className="flex items-center text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-sm">{company}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Partner With Us?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              These relationships allow us to provide comprehensive, reliable insurance solutions across a broad spectrum of client needs. 
              Join our network of trusted partners and clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="reui" className="px-8 py-4 text-lg">
                <button onClick={() => {
                  const element = document.getElementById('contact')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                }}>
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default PartnersClients
