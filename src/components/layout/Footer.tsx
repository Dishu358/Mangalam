import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight, Sparkles, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribed:', email);
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-secondary/30 via-muted/20 to-background border-t border-border">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl"
          style={{ backgroundColor: 'hsl(var(--primary) / 0.15)' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl"
          style={{ backgroundColor: 'hsl(var(--accent) / 0.15)' }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -40, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: 'hsl(var(--gradient-mid) / 0.12)' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />

        {/* Particle Grid */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        {/* Wave Animation */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-32 opacity-10"
          style={{
            background: `linear-gradient(90deg, transparent, hsl(var(--primary) / 0.4), transparent)`,
          }}
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Newsletter Section */}
      <div className="relative pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            className="relative max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Animated Border */}
            <div className="absolute inset-0 rounded-3xl premium-gradient opacity-60 blur-xl" />

            <div className="relative glass-strong rounded-3xl p-8 md:p-12 border border-primary/20 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left flex-1">
                  <div className="flex items-center gap-2 justify-center md:justify-start mb-3">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="h-6 w-6 text-accent" />
                    </motion.div>
                    <span className="text-sm text-accent font-semibold tracking-wider uppercase">Newsletter</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-gradient mb-3">
                    Stay Updated with Latest Offers
                  </h3>
                  <p className="text-muted-foreground text-lg">Get exclusive deals and product updates delivered to your inbox</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto min-w-[320px]">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-muted/50 border-border rounded-xl h-12 focus:border-primary focus:ring-2 focus:ring-primary/50"
                    required
                  />
                  <Button
                    type="submit"
                    className="premium-gradient rounded-xl px-8 h-12 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group text-white"
                  >
                    Subscribe
                    <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                className="w-14 h-14 premium-gradient rounded-2xl flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-2xl font-bold text-white">M</span>
              </motion.div>
              <div>
                <h2 className="text-xl font-bold text-foreground">MANGALAM</h2>
                <p className="text-xs text-accent tracking-widest font-semibold">PLASTICS</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              India's leading manufacturer and supplier of premium quality tarpaulins and industrial covers since 1999.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="w-11 h-11 glass rounded-xl flex items-center justify-center text-muted-foreground hover:premium-gradient hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-foreground">
              <span className="w-10 h-1 premium-gradient rounded-full" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/products', label: 'All Products' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact Us' },
                { to: '/track-order', label: 'Track Order' },
                { to: '/faq', label: 'FAQs' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-foreground">
              <span className="w-10 h-1 premium-gradient rounded-full" />
              Categories
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/products?category=heavy-duty', label: 'Heavy Duty Tarpaulins' },
                { to: '/products?category=waterproof', label: 'Waterproof Covers' },
                { to: '/products?category=agricultural', label: 'Agricultural Tarps' },
                { to: '/products?category=industrial', label: 'Industrial Covers' },
                { to: '/products?category=truck', label: 'Truck Covers' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-foreground">
              <span className="w-10 h-1 premium-gradient rounded-full" />
              Contact Us
            </h3>
            <ul className="space-y-4">
              <motion.li
                className="flex items-start gap-3 group"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-11 h-11 glass rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <span className="text-muted-foreground text-sm leading-relaxed">
                  Industrial Area, Sector 25, Faridabad, Haryana 121004, India
                </span>
              </motion.li>
              <motion.li
                className="flex items-center gap-3 group"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-11 h-11 glass rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <span className="text-muted-foreground">+91 1800-123-4567</span>
              </motion.li>
              <motion.li
                className="flex items-center gap-3 group"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-11 h-11 glass rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <span className="text-muted-foreground">info@mangalamplastics.com</span>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border relative z-10 glass">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; 2024 Mangalam Plastics. All rights reserved.</p>
            <div className="flex gap-6">
              {['Privacy Policy', 'Terms of Service', 'Shipping Policy'].map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
