import React from 'react';
import { Shield, Truck, Clock, Headphones, Award, Recycle } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Shield,
    title: '5 Year Warranty',
    description: 'All our products come with a comprehensive 5-year warranty against manufacturing defects.',
    gradient: 'from-primary to-cyan-400',
  },
  {
    icon: Truck,
    title: 'Free Delivery',
    description: 'Free shipping on all orders above ₹5,000. Fast delivery across India.',
    gradient: 'from-accent to-pink-400',
  },
  {
    icon: Clock,
    title: 'Quick Dispatch',
    description: 'Orders placed before 2 PM are dispatched the same day from our warehouse.',
    gradient: 'from-primary to-teal-400',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our dedicated support team is available round the clock to assist you.',
    gradient: 'from-accent to-purple-400',
  },
  {
    icon: Award,
    title: 'ISO Certified',
    description: 'All products manufactured under strict ISO 9001:2015 quality standards.',
    gradient: 'from-primary to-emerald-400',
  },
  {
    icon: Recycle,
    title: 'Eco-Friendly',
    description: 'Committed to sustainable manufacturing with recyclable materials.',
    gradient: 'from-accent to-violet-400',
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Award className="h-4 w-4 text-primary" />
            <span className="text-gradient">Our Promise</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="text-gradient">Mangalam?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're committed to providing the highest quality tarpaulins with exceptional service
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="glass p-8 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-500 h-full hover:shadow-2xl hover:shadow-primary/10">
                <motion.div 
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  whileHover={{ rotate: 5 }}
                >
                  <feature.icon className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-gradient transition-all duration-300">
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
  );
};

export default WhyChooseUs;
