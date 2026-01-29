import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, Phone, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { categories } from '@/data/products';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '@/components/ThemeToggle';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
    { to: '/track-order', label: 'Track Order' },
  ];

  return (
    <motion.header
      className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled
        ? 'glass shadow-lg shadow-primary/5'
        : 'bg-secondary'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Top bar */}
      <div className="bg-gradient-to-r from-secondary via-secondary to-secondary/95 py-2 text-sm border-b border-border/20">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-2 text-secondary-foreground"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Phone className="h-3 w-3 text-primary" />
            <span>+91 1800-123-4567</span>
          </motion.div>
          <motion.div
            className="hidden md:flex items-center gap-2 text-secondary-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Sparkles className="h-3 w-3 text-primary" />
            Free shipping on orders over ₹5000
          </motion.div>
          <motion.div
            className="flex items-center gap-4 text-secondary-foreground"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {isAuthenticated ? (
              <>
                <span className="hidden md:inline text-sm">Welcome, {user?.name}</span>
                <button onClick={logout} className="hover:text-primary transition-colors text-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-primary transition-colors text-sm">Login</Link>
                <Link to="/register" className="hover:text-primary transition-colors text-sm">Register</Link>
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 group-hover:shadow-primary/50 transition-shadow"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl font-bold text-primary-foreground">M</span>
            </motion.div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold tracking-tight">MANGALAM</h1>
              <p className="text-xs text-muted-foreground tracking-widest">PLASTICS</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="relative px-4 py-2 text-sm font-medium transition-colors group"
              >
                <span className={`relative z-10 ${location.pathname === link.to ? 'text-primary' : 'text-foreground group-hover:text-primary'}`}>
                  {link.label}
                </span>
                {location.pathname === link.to && (
                  <motion.div
                    className="absolute inset-0 bg-primary/10 rounded-lg"
                    layoutId="activeNav"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-4 py-2 text-sm font-medium hover:text-primary transition-colors">
                Categories <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass">
                {categories.map((cat) => (
                  <DropdownMenuItem
                    key={cat.id}
                    onClick={() => navigate(`/products?category=${cat.slug}`)}
                    className="cursor-pointer hover:bg-primary/10"
                  >
                    {cat.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-muted/50 border-transparent focus:border-primary focus:bg-background transition-all duration-300 rounded-xl"
              />
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative group">
                  <User className="h-5 w-5 group-hover:text-primary transition-colors" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass">
                {isAuthenticated ? (
                  <>
                    <div className="px-3 py-3 border-b border-border/50">
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-sm text-muted-foreground">{user?.email}</p>
                    </div>
                    {isAdmin ? (
                      <DropdownMenuItem onClick={() => navigate('/admin/dashboard')} className="cursor-pointer">
                        Admin Dashboard
                      </DropdownMenuItem>
                    ) : (
                      <>
                        <DropdownMenuItem onClick={() => navigate('/my-orders')} className="cursor-pointer">
                          My Orders
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate('/profile')} className="cursor-pointer">
                          Profile
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer">
                      Logout
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem onClick={() => navigate('/login')} className="cursor-pointer">
                      Customer Login
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/register')} className="cursor-pointer">
                      Create Account
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/admin/login')} className="cursor-pointer">
                      Admin Login
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Cart */}
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative group">
                <ShoppingCart className="h-5 w-5 group-hover:text-primary transition-colors" />
                {itemCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1"
                  >
                    <Badge className="h-5 w-5 flex items-center justify-center p-0 text-xs bg-gradient-to-r from-primary to-accent">
                      {itemCount}
                    </Badge>
                  </motion.div>
                )}
              </Button>
            </Link>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 glass">
                <nav className="flex flex-col gap-2 mt-8">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={link.to}
                        className={`block px-4 py-3 rounded-xl text-lg font-medium transition-all ${location.pathname === link.to
                          ? 'bg-primary/20 text-primary'
                          : 'hover:bg-muted'
                          }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  <div className="pt-4 border-t border-border/50">
                    <p className="px-4 text-sm text-muted-foreground mb-2">Categories</p>
                    {categories.map((cat, index) => (
                      <motion.div
                        key={cat.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (navLinks.length + index) * 0.1 }}
                      >
                        <Link
                          to={`/products?category=${cat.slug}`}
                          className="block px-4 py-2 text-sm hover:bg-muted rounded-lg transition-all"
                        >
                          {cat.name}
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* Theme Toggle in Mobile Menu */}
                  <div className="pt-4 border-t border-border/50">
                    <p className="px-4 text-sm text-muted-foreground mb-3">Theme</p>
                    <div className="px-4">
                      <ThemeToggle />
                    </div>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.form
              onSubmit={handleSearch}
              className="mt-4 md:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-xl"
                />
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
