'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Heart, Users, Award, Shield } from 'lucide-react'

const VisionMission = () => {
  const coreValues = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, delivering the highest quality service to our clients.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We conduct business with honesty, transparency, and ethical practices at all times.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Users,
      title: 'Teamwork',
      description: 'We work together as a cohesive team to achieve our goals and serve our clients effectively.',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Heart,
      title: 'Service',
      description: 'We are committed to providing exceptional service and support to our clients and community.',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Target,
      title: 'Empathy',
      description: 'We understand our clients\' needs and provide compassionate, personalized solutions.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Shield,
      title: 'Ethics',
      description: 'We uphold the highest ethical standards in all our business relationships and transactions.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
            Welcome to Agile Insurance Brokers Ltd
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-6">
            Agile Insurance Brokers Limited was incorporated in 2019 under the Companies Act, 2019 (Act 992).
            The Company aims to be a leader in providing high quality and competitively priced insurance services nationwide.
          </p>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Our mandate allows us to transact business with all registered insurance companies in Ghana.  
            Our brokerage services come to you at <strong>"NO COST TO YOU"</strong> and are designed to enhance 
            your risk management strategies while ensuring efficiency and cost savings.
          </p>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
              <Eye className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
              Our Vision
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To be everywhere risk exists.
            </p>
            <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
              We aim to be the leading insurance brokerage firm in Ghana, providing comprehensive 
              risk management solutions to businesses and individuals across the country.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary/10 rounded-full mb-6">
              <Target className="w-10 h-10 text-secondary" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To provide peace of mind to our customers through sound insurance and exceptional service.
            </p>
            <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
              We are committed to protecting what matters most to our clients through professional 
              advice, comprehensive coverage, and outstanding customer support.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
            Our Core Values
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The principles that guide our business and relationships with clients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="group"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${value.bgColor} rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <value.icon className={`w-8 h-8 ${value.color}`} />
              </div>
              <h4 className="text-xl font-semibold text-secondary mb-3">
                {value.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VisionMission
