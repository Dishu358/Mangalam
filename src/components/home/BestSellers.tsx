import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/products/ProductCard';
import { useProducts } from '@/hooks/useProducts';
import { motion } from 'framer-motion';

const BestSellers: React.FC = () => {
  const { getBestSellers } = useProducts();
  const bestSellers = getBestSellers();

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/30" />
      <div className="absolute inset-0 mesh-gradient opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4">
            <motion.div
              className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30"
              whileHover={{ rotate: 10, scale: 1.1 }}
              animate={{
                boxShadow: [
                  "0 10px 40px -10px hsl(var(--primary) / 0.3)",
                  "0 10px 60px -10px hsl(var(--primary) / 0.5)",
                  "0 10px 40px -10px hsl(var(--primary) / 0.3)",
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Flame className="h-7 w-7 text-primary-foreground" />
            </motion.div>
            <div>
              <motion.div
                className="flex items-center gap-2 mb-1"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-gradient">Trending Now</span>
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold">Best Sellers</h2>
              <p className="text-muted-foreground mt-1">Top picks loved by our customers</p>
            </div>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button asChild variant="outline" className="hidden md:flex rounded-xl border-2 hover:border-primary hover:bg-primary/10">
              <Link to="/products?sort=popular" className="group">
                Shop All
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
