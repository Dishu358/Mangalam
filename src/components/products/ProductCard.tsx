import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.specifications.sizes[0] || 'Default');
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -12 }}
    >
      <Card className="group overflow-hidden glass-strong border-border/50 hover:border-primary/50 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/20 card-hover">
        <Link to={`/product/${product.id}`}>
          <div className="relative aspect-[4/3] overflow-hidden bg-muted/30">
            <motion.img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.15 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {discount > 0 && (
                <Badge className="bg-destructive text-destructive-foreground font-bold">
                  {discount}% OFF
                </Badge>
              )}
              {product.bestSeller && (
                <Badge className="bg-accent text-accent-foreground flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Best Seller
                </Badge>
              )}
            </div>

            {/* Quick actions */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileHover={{ scale: 1.1 }}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Button size="icon" variant="secondary" className="h-9 w-9 rounded-xl glass backdrop-blur-sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>

            {/* Add to cart button */}
            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-6 group-hover:translate-y-0">
              <Button
                onClick={handleAddToCart}
                className="w-full rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground transition-all duration-300 shadow-lg"
                size="sm"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>

          <CardContent className="p-5">
            <div className="flex items-center gap-1 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-muted'
                      }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground ml-1">
                ({product.reviews})
              </span>
            </div>

            <h3 className="font-semibold text-base line-clamp-2 mb-3 group-hover:text-primary transition-colors duration-300">
              {product.name}
            </h3>

            <div className="flex items-center gap-3">
              <span className="text-xl font-bold text-primary">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <p className="text-xs text-muted-foreground mt-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {product.specifications.material} • {product.specifications.thickness}
            </p>
          </CardContent>
        </Link>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
