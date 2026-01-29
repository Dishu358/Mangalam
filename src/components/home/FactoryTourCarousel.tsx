import React from 'react';
import { motion } from 'framer-motion';
import { Play, ChevronLeft, ChevronRight, Factory, Sparkles } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';

const factoryImages = [
  {
    id: 1,
    image: '/products/heavy-duty-tarp.png',
    title: 'Heavy Duty Manufacturing',
    description: 'Premium quality heavy-duty tarpaulins with reinforced edges'
  },
  {
    id: 2,
    image: '/products/waterproof-cover.png',
    title: 'Waterproof PVC Covers',
    description: 'Advanced waterproof technology for maximum protection'
  },
  {
    id: 3,
    image: '/products/industrial-cover.png',
    title: 'Industrial Solutions',
    description: 'Heavy-duty covers for machinery and equipment protection'
  },
  {
    id: 4,
    image: '/products/agricultural-cover.png',
    title: 'Agricultural Products',
    description: 'Specialized tarps for farming and agricultural needs'
  },
  {
    id: 5,
    image: '/products/truck-cover.png',
    title: 'Transport Covers',
    description: 'Durable truck covers for cargo protection during transit'
  },
];

const FactoryTourCarousel: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 mesh-gradient opacity-50" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Factory className="h-4 w-4 text-primary" />
            <span className="text-gradient">Virtual Factory Tour</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-secondary-foreground">
            See Where Quality is{' '}
            <span className="text-gradient">Manufactured</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take a virtual tour of our 50,000 sq. ft. manufacturing facility and
            see how we create India's finest tarpaulins
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {factoryImages.map((item, index) => (
                <CarouselItem key={item.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="group cursor-pointer"
                  >
                    <div className="relative rounded-2xl overflow-hidden glass border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
                      {/* Image */}
                      <div className="aspect-[4/3] relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-80" />

                        {/* Play Button */}
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                          viewport={{ once: true }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg shadow-primary/30 pulse-glow"
                          >
                            <Play className="h-6 w-6 text-primary-foreground ml-1" fill="currentColor" />
                          </motion.div>
                        </motion.div>

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 + index * 0.1 }}
                            viewport={{ once: true }}
                          >
                            <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-gradient transition-all duration-300">
                              {item.title}
                            </h3>
                            <p className="text-muted-foreground text-sm">
                              {item.description}
                            </p>
                          </motion.div>
                        </div>
                      </div>

                      {/* Card Number */}
                      <div className="absolute top-4 left-4 w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-primary-foreground text-sm font-bold shadow-lg">
                        {String(index + 1).padStart(2, '0')}
                      </div>

                      {/* Sparkle on hover */}
                      <motion.div
                        className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={{ rotate: -45 }}
                        animate={{ rotate: 0 }}
                      >
                        <Sparkles className="h-5 w-5 text-primary" />
                      </motion.div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Custom Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <CarouselPrevious className="relative inset-auto translate-x-0 translate-y-0 h-12 w-12 bg-gradient-to-r from-primary to-primary/80 hover:from-primary hover:to-accent text-primary-foreground border-none rounded-xl glow">
                <ChevronLeft className="h-6 w-6" />
              </CarouselPrevious>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="rounded-xl px-8 glow">
                  <Play className="h-4 w-4 mr-2" />
                  Watch Full Tour
                </Button>
              </motion.div>

              <CarouselNext className="relative inset-auto translate-x-0 translate-y-0 h-12 w-12 bg-gradient-to-r from-primary to-primary/80 hover:from-primary hover:to-accent text-primary-foreground border-none rounded-xl glow">
                <ChevronRight className="h-6 w-6" />
              </CarouselNext>
            </div>
          </Carousel>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-border/30"
        >
          {[
            { value: '50,000+', label: 'Sq. Ft. Area' },
            { value: '200+', label: 'Workers' },
            { value: '10,000', label: 'Daily Production' },
            { value: '99.5%', label: 'Quality Rate' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              viewport={{ once: true }}
              className="text-center glass p-6 rounded-2xl"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.p
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1, type: "spring" }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-gradient"
              >
                {stat.value}
              </motion.p>
              <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FactoryTourCarousel;
