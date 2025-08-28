'use client'

import { motion } from 'framer-motion'
import { Shield, Heart, Car, Home, Users, Award, Clock, Phone, ArrowRight, User, UserCheck, UserCog, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/reui/button'
import { Card, CardContent } from '@/components/ui/reui/card'
import Link from 'next/link'

const AboutUs = () => {

  const services = [
    {
      icon: Shield,
      title: 'Risk Assessment & Advisory',
      description: 'We conduct thorough risk evaluations and place coverage with reputable insurers capable of handling claims promptly and efficiently.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Heart,
      title: 'Claims Management',
      description: 'We oversee the entire claims process from the accident scene to full settlement, allowing you to focus on your core business.',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Car,
      title: 'Insurance Audits & Policy Reviews',
      description: 'We assess your current policies, recommend appropriate coverage, and ensure you\'re adequately covered.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Home,
      title: 'Claims Pre-financing',
      description: 'In select cases, we facilitate advance claim payments under special terms to ease financial strain.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Users,
      title: 'Premium Negotiations',
      description: 'We secure the most competitive premium rates to help you save on costs.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: Award,
      title: 'Policy Renewal & Compliance Alerts',
      description: 'We manage renewals, updates, and compliance for vehicle insurance, roadworthiness certificates, and driver\'s licenses.',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
  ]

  const products = [
    {
      icon: Car,
      title: 'Motor Insurance',
      items: ['Third Party Only', 'Third Party, Fire & Theft', 'Comprehensive'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Shield,
      title: 'Marine Insurance',
      items: ['Covers loss or damage to ships, cargo, and transport during shipment.'],
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Users,
      title: 'Workmen\'s Compensation',
      items: ['Coverage for employer\'s liability due to injury or occupational disease.'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Home,
      title: 'Public Liability',
      items: ['Liability for third-party injury/property damage (mandatory under Act 1061).'],
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Heart,
      title: 'Health Insurance',
      items: ['Group and individual plans: OPD, surgery, hospitalization, evacuation, etc.'],
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: Award,
      title: 'Commercial Building Insurance',
      items: ['Mandatory cover for fire, collapse, earthquake, flood, etc.'],
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Shield,
      title: 'Group Life Comprehensive Plan',
      items: ['Customizable 24-hour coverage for employee benefits.'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Home,
      title: 'Assets All-Risk Insurance',
      items: ['Extensive protection against theft, damage, flood, breakdown, etc.'],
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Shield,
      title: 'Combined Fire & Burglary',
      items: ['Business protection against both fire and theft.'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Car,
      title: 'Goods-in-Transit Insurance',
      items: ['Covers cargo in transit against fire, theft, collision, natural disasters.'],
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Award,
      title: 'Insurance Bonds/Guarantees',
      items: ['Bid Bonds', 'Performance Bonds', 'Advance Mobilization Bonds'],
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: Heart,
      title: 'Travel Insurance',
      items: ['Cover for baggage, delays, missed connections, emergency medical.'],
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Users,
      title: 'Professional Indemnity',
      items: ['Covers professionals like doctors, nurses, etc.'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
  ]

  const team = [
    {
      name: 'Patrick Morttey',
      position: 'Board Chairman',
      description: 'Patrick Morttey is a distinguished finance and banking professional with extensive expertise in credit risk analysis, project financing, and value chain financing. With over three decades of experience in corporate and investment banking, he has successfully led and structured major financial transactions, including syndicated loans and strategic funding for large-scale projects in Ghana. As a former Deputy Head of Corporate Banking at GCB Bank PLC, he played a pivotal role in managing key corporate relationships, financing critical sectors like agriculture, oil & gas, and infrastructure. His contributions to financial re-engineering and commodity exchange development have significantly shaped Ghana\'s banking landscape. He holds an MBA in Finance from the University of Ghana and is a certified ACCA Level 1 professional.',
      icon: User,
      iconColor: 'text-blue-600',
      iconBgColor: 'bg-blue-50',
    },
    {
      name: 'Love Aklasi',
      position: 'Board Member',
      description: 'Love Aklasi is a seasoned banking and financial services professional with over 15 years of experience in branch operations, sales, and customer relationship management. She has held key leadership roles in Fidelity Bank Ghana and United Bank for Africa, where she successfully drove profitability, optimized operations, and enhanced customer engagement. She holds an MBA in Marketing from the University of Leicester and a BA in English from the University of Cape Coast.',
      icon: UserCheck,
      iconColor: 'text-green-600',
      iconBgColor: 'bg-green-50',
    },
    {
      name: 'Jemima Dei',
      position: 'Board Member',
      description: 'Jemima Dei is a distinguished legal practitioner with extensive experience in corporate finance, commercial litigation, and regulatory compliance. She is currently a Counsel at Kuenyehia & Nutsukpui, where she specializes in high-stakes commercial disputes, corporate advisory, and arbitration. She holds an LLM in Corporate Finance & Law from the University of Aberdeen and is a qualified lawyer in Ghana.',
      icon: UserCog,
      iconColor: 'text-purple-600',
      iconBgColor: 'bg-purple-50',
    },
    {
              name: 'Emmanuel Kobla Obey',
        position: 'Managing Director',
        description: 'Emmanuel Kobla Obey is an insurance practitioner with experience from Trinity Insurance Brokers and Metrix Brokerage Ltd. He has been in the insurance industry for 10 years and has acquired rich experience in diverse fields. He is the Managing Director of Agile Insurance Brokers Ltd and is assisted by an Operations Manager and two senior officers.',
      icon: UserPlus,
      iconColor: 'text-orange-600',
      iconBgColor: 'bg-orange-50',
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
            backgroundImage: 'url(/images/banners/Banner11_0.webp)',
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
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Agile Insurance Brokers Ltd is a dynamic Ghanaian-owned insurance brokerage firm committed to protecting businesses, people, and assets across Ghana.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
              Our Story
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Agile Insurance Brokers Limited was incorporated in 2019 under the Companies Act, 2019 (Act 992). 
              The Company aims to be a leader in providing high quality and competitively priced insurance services nationwide.
            </p>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mt-4">
              Our mandate allows us to transact business with all registered insurance companies in Ghana. 
              Our brokerage services come to you at <strong>"NO COST TO YOU"</strong> and are designed to enhance 
              your risk management strategies while ensuring efficiency and cost savings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Header Section */}
      <section className="relative py-32 overflow-hidden">
        {/* CSS-only Parallax Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url(/images/banners/Banner9_0.webp)',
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
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Professional insurance advisory and comprehensive risk management solutions tailored to your business needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="about-services" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              Core Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional insurance advisory and comprehensive risk management solutions tailored to your business needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex items-center justify-center w-16 h-16 ${service.bgColor} rounded-full mb-4`}>
                      <service.icon className={`w-8 h-8 ${service.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-secondary mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Header Section */}
      <section className="relative py-32 overflow-hidden">
        {/* CSS-only Parallax Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url(/images/banners/Banner4_0.webp)',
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
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Our Products
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Comprehensive insurance coverage for all your needs, from motor to marine insurance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              Insurance Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive insurance coverage for all your needs, from motor to marine insurance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <motion.div 
                      className={`inline-flex items-center justify-center w-16 h-16 ${product.bgColor} rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ 
                        scale: 1.1,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <product.icon className={`w-8 h-8 ${product.color}`} />
                    </motion.div>
                    <motion.h3 
                      className="text-xl font-semibold text-secondary mb-3"
                      whileHover={{ 
                        color: '#1e40af',
                        transition: { duration: 0.2 }
                      }}
                    >
                      {product.title}
                    </motion.h3>
                    <motion.ul 
                      className="text-muted-foreground space-y-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {product.items.map((item, itemIndex) => (
                        <motion.li 
                          key={itemIndex} 
                          className="text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.3 + index * 0.1 + itemIndex * 0.05 }}
                          viewport={{ once: true }}
                        >
                          {item}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Header Section */}
      <section className="relative py-32 overflow-hidden">
        {/* CSS-only Parallax Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url(/images/banners/Banner7_0.webp)',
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
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Our Team
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Meet our experienced professionals dedicated to providing you with the best insurance solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet our experienced professionals dedicated to providing you with the best insurance solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <motion.div 
                        className={`inline-flex items-center justify-center w-20 h-20 ${member.iconBgColor} rounded-full flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                        whileHover={{ 
                          scale: 1.1,
                          transition: { duration: 0.2 }
                        }}
                      >
                        <member.icon className={`w-10 h-10 ${member.iconColor}`} />
                      </motion.div>
                      <div className="flex-1">
                        <motion.h3 
                          className="text-xl font-semibold text-secondary mb-2"
                          whileHover={{ 
                            color: '#1e40af',
                            transition: { duration: 0.2 }
                          }}
                        >
                          {member.name}
                        </motion.h3>
                        <motion.p 
                          className="text-primary font-medium mb-3"
                          whileHover={{ 
                            color: '#dc2626',
                            transition: { duration: 0.2 }
                          }}
                        >
                          {member.position}
                        </motion.p>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {member.description}
                        </p>
                      </div>
                    </div>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Get expert insurance advice and find the perfect coverage for your needs. 
              Our brokerage services come at NO COST TO YOU and are designed to enhance your risk management strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="reui" className="px-8 py-4 text-lg">
                <button onClick={() => {
                  const element = document.getElementById('contact')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                }}>
                  Get Free Quote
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

export default AboutUs
