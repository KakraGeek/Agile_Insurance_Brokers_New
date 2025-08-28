'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Shield, Users, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/reui/button'
import { Card, CardContent } from '@/components/ui/reui/card'
import { Input } from '@/components/ui/reui/input'
import { Label } from '@/components/ui/reui/label'
import { Textarea } from '@/components/ui/reui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/reui/select'

const ContactUs = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Mobile',
      details: [
        '+233 244 104 087',
        '+233 248 290 188'
      ],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Mail,
      title: 'Email',
      details: [
        'info@agilebrokersgh.com'
      ],
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: MapPin,
      title: 'Main Office',
      details: [
        'Romick Plaza, Kweku Boi Street, Adenta',
        'GPS: GD-009-1766'
      ],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: [
        'Monday - Friday: 8:00 AM - 6:00 PM',
        'Saturday: 9:00 AM - 3:00 PM'
      ],
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const services = [
    'Motor Insurance',
    'Marine Insurance',
    'Workmen\'s Compensation',
    'Public Liability',
    'Health Insurance',
    'Commercial Building Insurance',
    'Group Life Comprehensive Plan',
    'Assets All-Risk Insurance',
    'Combined Fire & Burglary',
    'Goods-in-Transit Insurance',
    'Insurance Bonds/Guarantees',
    'Travel Insurance',
    'Professional Indemnity'
  ]

  const emergencyContacts = [
    {
      title: 'Emergency Claims',
      phone: '+233 244 104 087',
      description: 'Available for urgent claims and critical insurance matters'
    },
    {
      title: 'After Hours Support',
      phone: '+233 248 290 188',
      description: 'Available for critical insurance matters outside business hours'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        {/* Fixed Background Image - Completely Stationary */}
        <div 
          className="fixed inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/images/banners/Banner3_0.webp)',
            zIndex: -1,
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
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Get in touch with our expert team for personalized insurance advice and support. 
              We're here to help you find the perfect coverage for your needs at NO COST TO YOU.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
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
              Get In Touch
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Reach out to us through any of these channels. Our team is ready to assist you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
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
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex items-center justify-center w-16 h-16 ${info.bgColor} rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <info.icon className={`w-8 h-8 ${info.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-secondary mb-3">
                      {info.title}
                    </h3>
                    <div className="space-y-1">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-muted-foreground text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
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
              Send Us a Message
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <Card className="shadow-lg h-full">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Enter your first name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Enter your last name" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" placeholder="Enter your phone number" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Service of Interest</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service, index) => (
                            <SelectItem key={index} value={service.toLowerCase().replace(/\s+/g, '-')}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us about your insurance needs..."
                        rows={5}
                      />
                    </div>

                    <motion.div
                      whileHover={{ 
                        scale: 1.02,
                        transition: { duration: 0.2 }
                      }}
                      className="pt-4"
                    >
                      <Button type="submit" variant="reui" size="lg" className="w-full group">
                        Send Message
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Google Maps */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <div className="space-y-6">
                <div className="text-center lg:text-left">
                  <h3 className="text-2xl font-bold text-secondary mb-3">
                    Find Us
                  </h3>
                  <p className="text-muted-foreground">
                    Visit our office for in-person consultations and expert insurance advice.
                  </p>
                </div>
                
                <div className="w-full">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.398856658977!2d-0.1679549!3d5.7085873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9d3f7c9f0817%3A0x3a88f9cf7623b7d9!2s2%20Kweku%20Boi%20St%2C%20Adenta%20Municipality!5e0!3m2!1sen!2sgh!4v1724889600000!5m2!1sen!2sgh" 
                    width="100%" 
                    height="400" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-cards shadow-lg"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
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
              Emergency Support
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              For urgent insurance matters, we provide emergency support during and outside business hours.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {emergencyContacts.map((contact, index) => (
              <motion.div
                key={contact.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.3 }
                }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-red-200">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 rounded-full mb-4">
                      <Shield className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-secondary mb-3">
                      {contact.title}
                    </h3>
                    <p className="text-2xl font-bold text-red-600 mb-2">
                      {contact.phone}
                    </p>
                    <p className="text-muted-foreground">
                      {contact.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        {/* CSS-only Parallax Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url(/images/banners/Banner10_0.webp)',
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
        />
        
        {/* Dark Overlay for Better Logo Visibility */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Brand Logo Overlay */}
        <div className="relative z-10 flex justify-center items-center h-full">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <img
                src="/brand/Logo.png"
                alt="Agile Insurance Brokers Logo"
                className="w-64 h-auto md:w-80 lg:w-96"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactUs
