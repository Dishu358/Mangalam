import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Truck, CheckCircle2, MapPin, Calendar, Phone, Mail, Download, Printer } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface OrderStatus {
    status: 'pending' | 'processing' | 'shipped' | 'delivered';
    label: string;
    date: string;
    description: string;
}

interface OrderItem {
    id: string;
    name: string;
    quantity: number;
    price: number;
    image: string;
}

interface Order {
    orderNumber: string;
    status: 'pending' | 'processing' | 'shipped' | 'delivered';
    orderDate: string;
    estimatedDelivery: string;
    items: OrderItem[];
    subtotal: number;
    shipping: number;
    total: number;
    shippingAddress: {
        name: string;
        address: string;
        city: string;
        state: string;
        pincode: string;
        phone: string;
    };
    timeline: OrderStatus[];
}

// Mock order data - synced with My Orders page
const mockOrders: Record<string, Order> = {
    'ORD-2024-001': {
        orderNumber: 'ORD-2024-001',
        status: 'delivered',
        orderDate: '2024-01-25',
        estimatedDelivery: '2024-01-28',
        items: [
            {
                id: '1',
                name: 'Heavy Duty Tarpaulin 20x30 ft',
                quantity: 2,
                price: 2000,
                image: '/products/heavy-duty-tarp.png'
            },
            {
                id: '2',
                name: 'Waterproof Cover 10x12 ft',
                quantity: 1,
                price: 500,
                image: '/products/waterproof-cover.png'
            }
        ],
        subtotal: 4500,
        shipping: 0,
        total: 4500,
        shippingAddress: {
            name: 'Rajesh Kumar',
            address: '123, Industrial Area, Sector 25',
            city: 'Faridabad',
            state: 'Haryana',
            pincode: '121004',
            phone: '+91 98765 43210'
        },
        timeline: [
            {
                status: 'pending',
                label: 'Order Placed',
                date: '2024-01-25 10:30 AM',
                description: 'Your order has been received and is being processed'
            },
            {
                status: 'processing',
                label: 'Processing',
                date: '2024-01-25 11:15 AM',
                description: 'Your order is being prepared for shipment'
            },
            {
                status: 'shipped',
                label: 'Shipped',
                date: '2024-01-26 09:00 AM',
                description: 'Your order has been shipped and is on the way'
            },
            {
                status: 'delivered',
                label: 'Delivered',
                date: '2024-01-28 02:45 PM',
                description: 'Your order has been delivered successfully'
            }
        ]
    },
    'ORD-2024-002': {
        orderNumber: 'ORD-2024-002',
        status: 'shipped',
        orderDate: '2024-01-28',
        estimatedDelivery: '2024-02-02',
        items: [
            {
                id: '1',
                name: 'Agricultural Tarp 15x20 ft',
                quantity: 2,
                price: 1600,
                image: '/products/agricultural-tarp.png'
            }
        ],
        subtotal: 3200,
        shipping: 0,
        total: 3200,
        shippingAddress: {
            name: 'Priya Sharma',
            address: '456, Green Valley, Sector 12',
            city: 'Gurugram',
            state: 'Haryana',
            pincode: '122001',
            phone: '+91 98765 12345'
        },
        timeline: [
            {
                status: 'pending',
                label: 'Order Placed',
                date: '2024-01-28 03:20 PM',
                description: 'Your order has been received and is being processed'
            },
            {
                status: 'processing',
                label: 'Processing',
                date: '2024-01-28 04:00 PM',
                description: 'Your order is being prepared for shipment'
            },
            {
                status: 'shipped',
                label: 'Shipped',
                date: '2024-01-29 10:00 AM',
                description: 'Your order has been shipped and is on the way'
            },
            {
                status: 'delivered',
                label: 'Out for Delivery',
                date: 'Expected: Feb 02, 2024',
                description: 'Your order will be delivered soon'
            }
        ]
    },
    'ORD-2024-003': {
        orderNumber: 'ORD-2024-003',
        status: 'processing',
        orderDate: '2024-01-29',
        estimatedDelivery: '2024-02-05',
        items: [
            {
                id: '1',
                name: 'Industrial Cover 25x40 ft',
                quantity: 1,
                price: 3500,
                image: '/products/industrial-cover.png'
            },
            {
                id: '2',
                name: 'Truck Cover 18x24 ft',
                quantity: 1,
                price: 2100,
                image: '/products/truck-cover.png'
            }
        ],
        subtotal: 5600,
        shipping: 0,
        total: 5600,
        shippingAddress: {
            name: 'Amit Patel',
            address: '789, Transport Nagar',
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110001',
            phone: '+91 98765 67890'
        },
        timeline: [
            {
                status: 'pending',
                label: 'Order Placed',
                date: '2024-01-29 11:45 AM',
                description: 'Your order has been received and is being processed'
            },
            {
                status: 'processing',
                label: 'Processing',
                date: '2024-01-29 12:30 PM',
                description: 'Your order is being prepared for shipment'
            },
            {
                status: 'shipped',
                label: 'Shipped',
                date: 'Pending',
                description: 'Your order will be shipped soon'
            },
            {
                status: 'delivered',
                label: 'Delivered',
                date: 'Expected: Feb 05, 2024',
                description: 'Your order will be delivered soon'
            }
        ]
    }
};

// Tracking number to order ID mapping
const trackingToOrderMap: Record<string, string> = {
    'TRK123456789': 'ORD-2024-001',
    'TRK987654321': 'ORD-2024-002'
};

const TrackOrder: React.FC = () => {
    const [orderNumber, setOrderNumber] = useState('');
    const [order, setOrder] = useState<Order | null>(null);
    const [error, setError] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const searchTerm = orderNumber.toUpperCase().trim();

        // Try to find by order number first
        let foundOrder = mockOrders[searchTerm];

        // If not found, try tracking number
        if (!foundOrder && trackingToOrderMap[searchTerm]) {
            const orderId = trackingToOrderMap[searchTerm];
            foundOrder = mockOrders[orderId];
        }

        if (foundOrder) {
            setOrder(foundOrder);
        } else {
            setError('Order not found. Please check your order number or tracking number and try again.');
            setOrder(null);
        }
    };

    const getStatusIndex = (status: string) => {
        const statuses = ['pending', 'processing', 'shipped', 'delivered'];
        return statuses.indexOf(status);
    };

    const currentStatusIndex = order ? getStatusIndex(order.status) : -1;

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
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Track Your Order</h1>
                    <p className="text-muted-foreground text-lg">Enter your order number to track your shipment</p>
                </motion.div>

                {/* Search Form */}
                <motion.div
                    className="max-w-2xl mx-auto mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Card className="glass-strong border-primary/20">
                        <CardContent className="pt-6">
                            <form onSubmit={handleSearch} className="flex gap-3">
                                <div className="flex-1">
                                    <Input
                                        type="text"
                                        placeholder="Enter Order Number or Tracking Number (e.g., ORD-2024-001 or TRK123456789)"
                                        value={orderNumber}
                                        onChange={(e) => setOrderNumber(e.target.value)}
                                        className="h-12 text-lg rounded-xl"
                                        required
                                    />
                                </div>
                                <Button type="submit" size="lg" className="neon-glow premium-gradient rounded-xl px-8">
                                    <Search className="h-5 w-5 mr-2" />
                                    Track
                                </Button>
                            </form>
                            {error && (
                                <motion.p
                                    className="text-destructive mt-4 text-center"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    {error}
                                </motion.p>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Order Details */}
                {order && (
                    <motion.div
                        className="max-w-6xl mx-auto space-y-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Status Timeline */}
                        <Card className="glass-strong border-primary/20">
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    <span>Order Status</span>
                                    <span className="text-sm font-normal text-muted-foreground">
                                        Order #{order.orderNumber}
                                    </span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="relative">
                                    {/* Progress Line */}
                                    <div className="absolute top-6 left-0 right-0 h-1 bg-muted">
                                        <div
                                            className="h-full premium-gradient transition-all duration-1000"
                                            style={{ width: `${(currentStatusIndex / 3) * 100}%` }}
                                        />
                                    </div>

                                    {/* Timeline Steps */}
                                    <div className="relative grid grid-cols-4 gap-4">
                                        {order.timeline.map((item, index) => {
                                            const isCompleted = index <= currentStatusIndex;
                                            const isCurrent = index === currentStatusIndex;

                                            return (
                                                <motion.div
                                                    key={index}
                                                    className="flex flex-col items-center"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: index * 0.1 }}
                                                >
                                                    <div
                                                        className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all duration-500 ${isCompleted
                                                            ? 'premium-gradient neon-glow'
                                                            : 'bg-muted'
                                                            } ${isCurrent ? 'scale-110' : ''}`}
                                                    >
                                                        {index === 0 && <Package className="h-6 w-6 text-white" />}
                                                        {index === 1 && <Package className="h-6 w-6 text-white" />}
                                                        {index === 2 && <Truck className="h-6 w-6 text-white" />}
                                                        {index === 3 && <CheckCircle2 className="h-6 w-6 text-white" />}
                                                    </div>
                                                    <h4 className={`font-semibold text-sm mb-1 ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                                                        {item.label}
                                                    </h4>
                                                    <p className="text-xs text-muted-foreground text-center">{item.date}</p>
                                                    <p className="text-xs text-muted-foreground text-center mt-1 hidden md:block">
                                                        {item.description}
                                                    </p>
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Order Items */}
                            <Card className="glass-strong border-primary/20">
                                <CardHeader>
                                    <CardTitle>Order Items</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-20 h-20 object-cover rounded-lg"
                                            />
                                            <div className="flex-1">
                                                <h4 className="font-semibold mb-1">{item.name}</h4>
                                                <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                                                <p className="text-sm font-semibold text-primary mt-1">₹{item.price.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    ))}

                                    <div className="border-t border-border pt-4 space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Subtotal</span>
                                            <span>₹{order.subtotal.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Shipping</span>
                                            <span>₹{order.shipping.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                                            <span>Total</span>
                                            <span className="text-gradient">₹{order.total.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Shipping Details */}
                            <div className="space-y-6">
                                <Card className="glass-strong border-primary/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <MapPin className="h-5 w-5 text-primary" />
                                            Shipping Address
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2 text-sm">
                                            <p className="font-semibold">{order.shippingAddress.name}</p>
                                            <p className="text-muted-foreground">{order.shippingAddress.address}</p>
                                            <p className="text-muted-foreground">
                                                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                                            </p>
                                            <div className="flex items-center gap-2 pt-2">
                                                <Phone className="h-4 w-4 text-primary" />
                                                <span>{order.shippingAddress.phone}</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="glass-strong border-primary/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Calendar className="h-5 w-5 text-primary" />
                                            Delivery Information
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Order Date</span>
                                            <span className="font-semibold">{new Date(order.orderDate).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Estimated Delivery</span>
                                            <span className="font-semibold text-primary">{new Date(order.estimatedDelivery).toLocaleDateString()}</span>
                                        </div>
                                    </CardContent>
                                </Card>

                                <div className="flex gap-3">
                                    <Button variant="outline" className="flex-1 rounded-xl">
                                        <Download className="h-4 w-4 mr-2" />
                                        Download Invoice
                                    </Button>
                                    <Button variant="outline" className="flex-1 rounded-xl">
                                        <Printer className="h-4 w-4 mr-2" />
                                        Print
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Help Section */}
                {!order && !error && (
                    <motion.div
                        className="max-w-2xl mx-auto text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Card className="glass border-primary/10">
                            <CardContent className="pt-6">
                                <h3 className="text-lg font-semibold mb-3">Need Help?</h3>
                                <p className="text-muted-foreground mb-4">
                                    Can't find your order? Contact our customer support team.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                    <Button variant="outline" className="rounded-xl">
                                        <Phone className="h-4 w-4 mr-2" />
                                        Call Support
                                    </Button>
                                    <Button variant="outline" className="rounded-xl">
                                        <Mail className="h-4 w-4 mr-2" />
                                        Email Us
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default TrackOrder;
