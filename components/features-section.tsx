'use client'

import { motion } from 'framer-motion'
import { Shield, Heart, Car, Home, Users, Award, Clock, Phone } from 'lucide-react'

const FeaturesSection = () => {
  const features = [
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

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Our Core Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional insurance advisory and comprehensive risk management solutions tailored to your business needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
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
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-full mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-secondary mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
