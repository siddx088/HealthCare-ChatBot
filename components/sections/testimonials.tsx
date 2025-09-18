"use client"

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Working Mother",
      content: "HealthBot helped me understand my symptoms at 2 AM when my doctor wasn't available. The guidance was spot-on and gave me peace of mind until I could see my physician.",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "Dr. Michael Chen",
      role: "Family Physician",
      content: "I recommend HealthBot to my patients for initial symptom assessment. It's remarkably accurate and helps them prepare better questions for our consultations.",
      rating: 5,
      avatar: "👨‍⚕️"
    },
    {
      name: "Emily Rodriguez",
      role: "College Student",
      content: "As a student without easy access to healthcare, HealthBot has been invaluable. It's like having a medical professional in my pocket 24/7.",
      rating: 5,
      avatar: "👩‍🎓"
    },
    {
      name: "Robert Thompson",
      role: "Senior Citizen",
      content: "The voice feature is fantastic for someone like me who isn't great with typing. HealthBot understands my concerns and explains things clearly.",
      rating: 5,
      avatar: "👴"
    },
    {
      name: "Lisa Park",
      role: "Nurse Practitioner",
      content: "HealthBot's symptom checker is incredibly sophisticated. It asks the right questions and provides comprehensive health insights that align with medical best practices.",
      rating: 5,
      avatar: "👩‍⚕️"
    },
    {
      name: "James Wilson",
      role: "Tech Professional",
      content: "The AI is impressively knowledgeable and the interface is intuitive. It's revolutionizing how I approach my health and wellness decisions.",
      rating: 5,
      avatar: "👨‍💻"
    }
  ]

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            What Our <span className="gradient-text">Users Say</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Join thousands of satisfied users who trust HealthBot for their healthcare needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="relative p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 h-full">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-8 h-8 text-blue-500" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-2xl mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-8 px-8 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">4.9/5</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">50K+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Happy Users</div>
            </div>
            <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">99%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}