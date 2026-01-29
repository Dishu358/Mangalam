import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle, Package, Truck, CreditCard, Shield, Phone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface FAQ {
    question: string;
    answer: string;
    category: string;
}

const faqs: FAQ[] = [
    {
        category: 'Orders & Payment',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit/debit cards, UPI, net banking, and Cash on Delivery (COD) for orders above ₹500. Online payments are processed securely through our payment gateway.'
    },
    {
        category: 'Orders & Payment',
        question: 'Can I modify or cancel my order?',
        answer: 'Yes, you can modify or cancel your order within 2 hours of placing it. Please contact our customer support team immediately. Once the order is processed, modifications may not be possible.'
    },
    {
        category: 'Orders & Payment',
        question: 'Do you provide GST invoices?',
        answer: 'Yes, we provide GST invoices for all orders. The invoice will be sent to your registered email address and will also be available in your order history.'
    },
    {
        category: 'Shipping & Delivery',
        question: 'What are the shipping charges?',
        answer: 'Shipping charges vary based on order value and location. Orders above ₹5,000 qualify for free shipping. For orders below this amount, shipping charges typically range from ₹100-₹500.'
    },
    {
        category: 'Shipping & Delivery',
        question: 'How long does delivery take?',
        answer: 'Standard delivery takes 5-7 business days. Express delivery (2-3 days) is available in select cities. Delivery times may vary based on your location and product availability.'
    },
    {
        category: 'Shipping & Delivery',
        question: 'Do you ship internationally?',
        answer: 'Currently, we only ship within India. We are working on expanding our services to international markets. Please check back for updates.'
    },
    {
        category: 'Products',
        question: 'What materials are your tarpaulins made from?',
        answer: 'We offer tarpaulins in various materials including HDPE (High-Density Polyethylene), PVC (Polyvinyl Chloride), canvas, and specialized materials for specific applications. Each product page lists detailed specifications.'
    },
    {
        category: 'Products',
        question: 'Can I get custom-sized tarpaulins?',
        answer: 'Yes! We offer custom sizing for most of our products. Please contact our sales team with your requirements, and we will provide a quote within 24 hours.'
    },
    {
        category: 'Products',
        question: 'What is the warranty on your products?',
        answer: 'All our products come with a manufacturer warranty ranging from 6 months to 2 years, depending on the product type. Please check individual product pages for specific warranty information.'
    },
    {
        category: 'Returns & Refunds',
        question: 'What is your return policy?',
        answer: 'We offer a 7-day return policy for unused products in original packaging. Custom-made products are not eligible for returns unless there is a manufacturing defect.'
    },
    {
        category: 'Returns & Refunds',
        question: 'How do I initiate a return?',
        answer: 'To initiate a return, please contact our customer support with your order number and reason for return. Our team will guide you through the process and arrange for pickup if applicable.'
    },
    {
        category: 'Returns & Refunds',
        question: 'When will I receive my refund?',
        answer: 'Refunds are processed within 7-10 business days after we receive and inspect the returned product. The amount will be credited to your original payment method.'
    }
];

const categories = [
    { name: 'All', icon: HelpCircle },
    { name: 'Orders & Payment', icon: CreditCard },
    { name: 'Shipping & Delivery', icon: Truck },
    { name: 'Products', icon: Package },
    { name: 'Returns & Refunds', icon: Shield }
];

const FAQ: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const filteredFAQs = faqs.filter(faq => {
        const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-12">
            <div className="container mx-auto px-4">
                {/* Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Find answers to common questions about our products, shipping, and policies
                    </p>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    className="max-w-2xl mx-auto mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Search for answers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-12 h-14 text-lg rounded-xl glass-strong border-primary/20"
                        />
                    </div>
                </motion.div>

                {/* Category Filters */}
                <motion.div
                    className="flex flex-wrap justify-center gap-3 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    {categories.map((category) => {
                        const Icon = category.icon;
                        const isActive = selectedCategory === category.name;

                        return (
                            <Button
                                key={category.name}
                                onClick={() => setSelectedCategory(category.name)}
                                variant={isActive ? 'default' : 'outline'}
                                className={`rounded-xl ${isActive ? 'premium-gradient neon-glow' : ''}`}
                            >
                                <Icon className="h-4 w-4 mr-2" />
                                {category.name}
                            </Button>
                        );
                    })}
                </motion.div>

                {/* FAQ List */}
                <div className="max-w-4xl mx-auto space-y-4">
                    {filteredFAQs.length > 0 ? (
                        filteredFAQs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                            >
                                <Card className="glass-strong border-primary/20 overflow-hidden hover:border-primary/40 transition-all duration-300">
                                    <button
                                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                        className="w-full text-left p-6 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
                                    >
                                        <div className="flex-1">
                                            <span className="text-xs text-primary font-semibold mb-2 block">
                                                {faq.category}
                                            </span>
                                            <h3 className="text-lg font-semibold">{faq.question}</h3>
                                        </div>
                                        <motion.div
                                            animate={{ rotate: openIndex === index ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <ChevronDown className="h-5 w-5 text-primary shrink-0" />
                                        </motion.div>
                                    </button>

                                    <AnimatePresence>
                                        {openIndex === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <CardContent className="pt-0 pb-6 px-6">
                                                    <p className="text-muted-foreground leading-relaxed">
                                                        {faq.answer}
                                                    </p>
                                                </CardContent>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </Card>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-12"
                        >
                            <p className="text-muted-foreground text-lg">
                                No FAQs found matching your search. Try different keywords.
                            </p>
                        </motion.div>
                    )}
                </div>

                {/* Contact Support */}
                <motion.div
                    className="max-w-2xl mx-auto mt-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <Card className="glass-strong border-primary/20">
                        <CardContent className="p-8 text-center">
                            <h3 className="text-2xl font-bold mb-3">Still have questions?</h3>
                            <p className="text-muted-foreground mb-6">
                                Our customer support team is here to help you
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <Button className="premium-gradient neon-glow rounded-xl">
                                    <Phone className="h-4 w-4 mr-2" />
                                    Call: +91 1800-123-4567
                                </Button>
                                <Button variant="outline" className="rounded-xl">
                                    <HelpCircle className="h-4 w-4 mr-2" />
                                    Contact Support
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default FAQ;
