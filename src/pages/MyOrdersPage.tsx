import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, XCircle, Eye, Download, Search, MapPin, Calendar, CreditCard, ChevronRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

// Enhanced order interface
interface OrderItem {
    name: string;
    quantity: number;
    price: number;
    image?: string;
}

interface Order {
    id: string;
    date: string;
    status: 'delivered' | 'shipped' | 'processing' | 'confirmed' | 'cancelled';
    total: number;
    items: OrderItem[];
    deliveryDate?: string;
    estimatedDelivery?: string;
    trackingNumber?: string;
    cancelledDate?: string;
    cancelReason?: string;
    shippingAddress: {
        name: string;
        address: string;
        city: string;
        state: string;
        pincode: string;
        phone: string;
    };
    paymentMethod: string;
    timeline: {
        status: string;
        date: string;
        description: string;
        completed: boolean;
    }[];
}

// Enhanced mock order data with complete timeline
const mockOrders: Order[] = [
    {
        id: 'ORD-2024-001',
        date: '2024-01-25',
        status: 'delivered',
        total: 4500,
        items: [
            { name: 'Heavy Duty Tarpaulin 20x30 ft', quantity: 2, price: 2000 },
            { name: 'Waterproof Cover 10x12 ft', quantity: 1, price: 500 },
        ],
        deliveryDate: '2024-01-28',
        trackingNumber: 'TRK123456789',
        shippingAddress: {
            name: 'Rajesh Kumar',
            address: '123, Industrial Area, Sector 25',
            city: 'Faridabad',
            state: 'Haryana',
            pincode: '121004',
            phone: '+91 98765 43210',
        },
        paymentMethod: 'UPI',
        timeline: [
            { status: 'Order Placed', date: '2024-01-25 10:30 AM', description: 'Your order has been placed successfully', completed: true },
            { status: 'Order Confirmed', date: '2024-01-25 11:15 AM', description: 'Order confirmed and being prepared', completed: true },
            { status: 'Shipped', date: '2024-01-26 09:00 AM', description: 'Order shipped from warehouse', completed: true },
            { status: 'Out for Delivery', date: '2024-01-28 08:30 AM', description: 'Order is out for delivery', completed: true },
            { status: 'Delivered', date: '2024-01-28 02:45 PM', description: 'Order delivered successfully', completed: true },
        ],
    },
    {
        id: 'ORD-2024-002',
        date: '2024-01-28',
        status: 'shipped',
        total: 3200,
        items: [
            { name: 'Agricultural Tarp 15x20 ft', quantity: 2, price: 1600 },
        ],
        estimatedDelivery: '2024-02-02',
        trackingNumber: 'TRK987654321',
        shippingAddress: {
            name: 'Priya Sharma',
            address: '456, Green Valley, Sector 12',
            city: 'Gurugram',
            state: 'Haryana',
            pincode: '122001',
            phone: '+91 98765 12345',
        },
        paymentMethod: 'Credit Card',
        timeline: [
            { status: 'Order Placed', date: '2024-01-28 03:20 PM', description: 'Your order has been placed successfully', completed: true },
            { status: 'Order Confirmed', date: '2024-01-28 04:00 PM', description: 'Order confirmed and being prepared', completed: true },
            { status: 'Shipped', date: '2024-01-29 10:00 AM', description: 'Order shipped from warehouse', completed: true },
            { status: 'In Transit', date: '2024-01-30 09:00 AM', description: 'Order is in transit to your location', completed: false },
            { status: 'Out for Delivery', date: 'Expected: 2024-02-02', description: 'Order will be out for delivery', completed: false },
        ],
    },
    {
        id: 'ORD-2024-003',
        date: '2024-01-29',
        status: 'processing',
        total: 5600,
        items: [
            { name: 'Industrial Cover 25x40 ft', quantity: 1, price: 3500 },
            { name: 'Truck Cover 18x24 ft', quantity: 1, price: 2100 },
        ],
        estimatedDelivery: '2024-02-05',
        shippingAddress: {
            name: 'Amit Patel',
            address: '789, Transport Nagar',
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110001',
            phone: '+91 98765 67890',
        },
        paymentMethod: 'Cash on Delivery',
        timeline: [
            { status: 'Order Placed', date: '2024-01-29 11:45 AM', description: 'Your order has been placed successfully', completed: true },
            { status: 'Order Confirmed', date: '2024-01-29 12:30 PM', description: 'Order confirmed and being prepared', completed: true },
            { status: 'Processing', date: 'In Progress', description: 'Order is being processed', completed: false },
            { status: 'Shipped', date: 'Pending', description: 'Order will be shipped soon', completed: false },
        ],
    },
    {
        id: 'ORD-2024-004',
        date: '2024-01-27',
        status: 'confirmed',
        total: 2800,
        items: [
            { name: 'Clear Tarpaulin 12x15 ft', quantity: 2, price: 1400 },
        ],
        estimatedDelivery: '2024-02-03',
        shippingAddress: {
            name: 'Sunita Verma',
            address: '321, Market Road',
            city: 'Noida',
            state: 'Uttar Pradesh',
            pincode: '201301',
            phone: '+91 98765 11111',
        },
        paymentMethod: 'Net Banking',
        timeline: [
            { status: 'Order Placed', date: '2024-01-27 05:15 PM', description: 'Your order has been placed successfully', completed: true },
            { status: 'Order Confirmed', date: '2024-01-27 06:00 PM', description: 'Order confirmed and being prepared', completed: true },
            { status: 'Processing', date: 'Pending', description: 'Order will be processed soon', completed: false },
        ],
    },
    {
        id: 'ORD-2024-005',
        date: '2024-01-15',
        status: 'cancelled',
        total: 1800,
        items: [
            { name: 'Waterproof Tarp 10x12 ft', quantity: 2, price: 900 },
        ],
        cancelledDate: '2024-01-16',
        cancelReason: 'Customer requested cancellation - Changed requirements',
        shippingAddress: {
            name: 'Vikram Singh',
            address: '555, Old City',
            city: 'Jaipur',
            state: 'Rajasthan',
            pincode: '302001',
            phone: '+91 98765 22222',
        },
        paymentMethod: 'UPI',
        timeline: [
            { status: 'Order Placed', date: '2024-01-15 02:30 PM', description: 'Your order has been placed successfully', completed: true },
            { status: 'Cancelled', date: '2024-01-16 10:00 AM', description: 'Order cancelled as per customer request', completed: true },
        ],
    },
];

const statusConfig = {
    delivered: {
        icon: CheckCircle,
        color: 'text-green-500',
        bg: 'bg-green-500/10',
        borderColor: 'border-green-500/20',
        label: 'Delivered',
    },
    shipped: {
        icon: Truck,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10',
        borderColor: 'border-blue-500/20',
        label: 'Shipped',
    },
    processing: {
        icon: Clock,
        color: 'text-amber-500',
        bg: 'bg-amber-500/10',
        borderColor: 'border-amber-500/20',
        label: 'Processing',
    },
    confirmed: {
        icon: CheckCircle,
        color: 'text-purple-500',
        bg: 'bg-purple-500/10',
        borderColor: 'border-purple-500/20',
        label: 'Confirmed',
    },
    cancelled: {
        icon: XCircle,
        color: 'text-red-500',
        bg: 'bg-red-500/10',
        borderColor: 'border-red-500/20',
        label: 'Cancelled',
    },
};

const MyOrdersPage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [statusFilter, setStatusFilter] = useState<string>('all');

    // Enhanced filtering
    const filteredOrders = mockOrders.filter((order) => {
        const matchesSearch =
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.items.some((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
            order.shippingAddress.name.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <Layout>
            <div className="min-h-screen gradient-bg py-12">
                <div className="container mx-auto px-4">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-14 h-14 premium-gradient rounded-2xl flex items-center justify-center shadow-lg">
                                <Package className="h-7 w-7 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold text-gradient">My Orders</h1>
                                <p className="text-muted-foreground text-lg">Track and manage your orders</p>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                            {[
                                { label: 'Total Orders', value: mockOrders.length, color: 'text-primary' },
                                { label: 'Delivered', value: mockOrders.filter(o => o.status === 'delivered').length, color: 'text-green-500' },
                                { label: 'Shipped', value: mockOrders.filter(o => o.status === 'shipped').length, color: 'text-blue-500' },
                                { label: 'Processing', value: mockOrders.filter(o => o.status === 'processing').length, color: 'text-amber-500' },
                                { label: 'Cancelled', value: mockOrders.filter(o => o.status === 'cancelled').length, color: 'text-red-500' },
                            ].map((stat, idx) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="glass-strong rounded-xl p-4 text-center"
                                >
                                    <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Search and Filter */}
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Search by Order ID, Product Name, or Customer Name..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 glass-strong h-12"
                                />
                            </div>
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-full md:w-48 glass-strong h-12">
                                    <SelectValue placeholder="Filter by Status" />
                                </SelectTrigger>
                                <SelectContent className="glass-strong">
                                    <SelectItem value="all">All Orders</SelectItem>
                                    <SelectItem value="delivered">Delivered</SelectItem>
                                    <SelectItem value="shipped">Shipped</SelectItem>
                                    <SelectItem value="processing">Processing</SelectItem>
                                    <SelectItem value="confirmed">Confirmed</SelectItem>
                                    <SelectItem value="cancelled">Cancelled</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </motion.div>

                    {/* Orders List */}
                    <AnimatePresence mode="wait">
                        <div className="space-y-6">
                            {filteredOrders.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="glass-strong rounded-2xl p-12 text-center"
                                >
                                    <Package className="h-20 w-20 text-muted-foreground mx-auto mb-4 opacity-50" />
                                    <h3 className="text-2xl font-semibold mb-2">No orders found</h3>
                                    <p className="text-muted-foreground text-lg">
                                        {searchQuery || statusFilter !== 'all'
                                            ? 'Try adjusting your search or filter'
                                            : "You haven't placed any orders yet"}
                                    </p>
                                </motion.div>
                            ) : (
                                filteredOrders.map((order, index) => {
                                    const StatusIcon = statusConfig[order.status].icon;
                                    const statusInfo = statusConfig[order.status];

                                    return (
                                        <motion.div
                                            key={order.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <Card className={`glass-strong border-2 ${statusInfo.borderColor} overflow-hidden card-hover`}>
                                                <CardHeader className="border-b border-border/50 bg-gradient-to-r from-primary/5 to-accent/5">
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                        <div className="flex-1">
                                                            <CardTitle className="flex items-center gap-3 flex-wrap">
                                                                <span className="text-foreground text-xl">{order.id}</span>
                                                                <Badge className={`${statusInfo.bg} ${statusInfo.color} border-0 px-3 py-1`}>
                                                                    <StatusIcon className="h-4 w-4 mr-1" />
                                                                    {statusInfo.label}
                                                                </Badge>
                                                            </CardTitle>
                                                            <CardDescription className="mt-2 flex items-center gap-2">
                                                                <Calendar className="h-4 w-4" />
                                                                Ordered on {new Date(order.date).toLocaleDateString('en-IN', {
                                                                    year: 'numeric',
                                                                    month: 'long',
                                                                    day: 'numeric',
                                                                })}
                                                            </CardDescription>
                                                        </div>
                                                        <div className="text-left md:text-right">
                                                            <p className="text-3xl font-bold text-gradient">
                                                                ₹{order.total.toLocaleString()}
                                                            </p>
                                                            <p className="text-sm text-muted-foreground mt-1">
                                                                {order.items.reduce((sum, item) => sum + item.quantity, 0)} items • {order.paymentMethod}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </CardHeader>

                                                <CardContent className="pt-6">
                                                    {/* Order Timeline - Only for non-cancelled orders */}
                                                    {order.status !== 'cancelled' && order.timeline && (
                                                        <div className="mb-6 p-4 glass rounded-xl">
                                                            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                                                                <Truck className="h-4 w-4 text-primary" />
                                                                Order Timeline
                                                            </h4>
                                                            <div className="relative">
                                                                {order.timeline.map((step, idx) => (
                                                                    <div key={idx} className="flex gap-4 pb-6 last:pb-0">
                                                                        <div className="flex flex-col items-center">
                                                                            <div
                                                                                className={`w-8 h-8 rounded-full flex items-center justify-center ${step.completed
                                                                                        ? 'bg-primary text-white'
                                                                                        : 'bg-muted text-muted-foreground'
                                                                                    }`}
                                                                            >
                                                                                {step.completed ? (
                                                                                    <CheckCircle className="h-4 w-4" />
                                                                                ) : (
                                                                                    <Clock className="h-4 w-4" />
                                                                                )}
                                                                            </div>
                                                                            {idx < order.timeline.length - 1 && (
                                                                                <div
                                                                                    className={`w-0.5 h-full min-h-[40px] ${step.completed ? 'bg-primary' : 'bg-border'
                                                                                        }`}
                                                                                />
                                                                            )}
                                                                        </div>
                                                                        <div className="flex-1 pb-2">
                                                                            <p className={`font-semibold ${step.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                                                                                {step.status}
                                                                            </p>
                                                                            <p className="text-sm text-muted-foreground">{step.date}</p>
                                                                            <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Order Items */}
                                                    <div className="space-y-3 mb-6">
                                                        <h4 className="font-semibold text-foreground flex items-center gap-2">
                                                            <Package className="h-4 w-4 text-primary" />
                                                            Order Items
                                                        </h4>
                                                        {order.items.map((item, idx) => (
                                                            <motion.div
                                                                key={idx}
                                                                initial={{ opacity: 0, x: -20 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                transition={{ delay: idx * 0.1 }}
                                                                className="flex items-center justify-between p-4 rounded-xl glass hover:bg-primary/5 transition-colors"
                                                            >
                                                                <div className="flex items-center gap-4">
                                                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                                                        <Package className="h-6 w-6 text-primary" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="font-medium text-foreground">{item.name}</p>
                                                                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                                                                    </div>
                                                                </div>
                                                                <p className="font-bold text-foreground text-lg">₹{item.price.toLocaleString()}</p>
                                                            </motion.div>
                                                        ))}
                                                    </div>

                                                    {/* Order Info Grid */}
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                                        {order.trackingNumber && (
                                                            <div className="glass rounded-xl p-4">
                                                                <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                                                                    <Truck className="h-4 w-4" />
                                                                    Tracking Number
                                                                </p>
                                                                <p className="font-mono font-bold text-primary text-lg">{order.trackingNumber}</p>
                                                            </div>
                                                        )}
                                                        {(order.estimatedDelivery || order.deliveryDate) && (
                                                            <div className="glass rounded-xl p-4">
                                                                <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                                                                    <Calendar className="h-4 w-4" />
                                                                    {order.status === 'delivered' ? 'Delivered On' : 'Estimated Delivery'}
                                                                </p>
                                                                <p className="font-bold text-foreground text-lg">
                                                                    {new Date(order.deliveryDate || order.estimatedDelivery!).toLocaleDateString('en-IN', {
                                                                        year: 'numeric',
                                                                        month: 'long',
                                                                        day: 'numeric',
                                                                    })}
                                                                </p>
                                                            </div>
                                                        )}
                                                        <div className="glass rounded-xl p-4">
                                                            <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                                                                <CreditCard className="h-4 w-4" />
                                                                Payment Method
                                                            </p>
                                                            <p className="font-bold text-foreground text-lg">{order.paymentMethod}</p>
                                                        </div>
                                                        <div className="glass rounded-xl p-4">
                                                            <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                                                                <MapPin className="h-4 w-4" />
                                                                Delivery To
                                                            </p>
                                                            <p className="font-bold text-foreground">{order.shippingAddress.name}</p>
                                                            <p className="text-sm text-muted-foreground">{order.shippingAddress.city}</p>
                                                        </div>
                                                        {order.cancelReason && (
                                                            <div className="glass rounded-xl p-4 md:col-span-2 border-2 border-red-500/20">
                                                                <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                                                                    <XCircle className="h-4 w-4 text-red-500" />
                                                                    Cancellation Reason
                                                                </p>
                                                                <p className="font-semibold text-red-500">{order.cancelReason}</p>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Actions */}
                                                    <div className="flex flex-wrap gap-3">
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button
                                                                    variant="outline"
                                                                    className="flex-1 sm:flex-none glass border-primary/20 hover:bg-primary/10"
                                                                    onClick={() => setSelectedOrder(order)}
                                                                >
                                                                    <Eye className="h-4 w-4 mr-2" />
                                                                    View Full Details
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="glass-strong max-w-3xl max-h-[90vh] overflow-y-auto">
                                                                <DialogHeader>
                                                                    <DialogTitle className="text-gradient text-2xl">Order Details</DialogTitle>
                                                                    <DialogDescription className="text-base">
                                                                        Complete information about order {selectedOrder?.id}
                                                                    </DialogDescription>
                                                                </DialogHeader>
                                                                {selectedOrder && (
                                                                    <div className="space-y-6 mt-4">
                                                                        {/* Order Summary */}
                                                                        <div className="grid grid-cols-2 gap-4 p-4 glass rounded-xl">
                                                                            <div>
                                                                                <p className="text-sm text-muted-foreground">Order ID</p>
                                                                                <p className="font-bold text-lg">{selectedOrder.id}</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="text-sm text-muted-foreground">Status</p>
                                                                                <Badge className={`${statusInfo.bg} ${statusInfo.color} border-0 mt-1`}>
                                                                                    <StatusIcon className="h-3 w-3 mr-1" />
                                                                                    {statusInfo.label}
                                                                                </Badge>
                                                                            </div>
                                                                            <div>
                                                                                <p className="text-sm text-muted-foreground">Order Date</p>
                                                                                <p className="font-semibold">{new Date(selectedOrder.date).toLocaleDateString('en-IN')}</p>
                                                                            </div>
                                                                            <div>
                                                                                <p className="text-sm text-muted-foreground">Total Amount</p>
                                                                                <p className="font-bold text-primary text-xl">₹{selectedOrder.total.toLocaleString()}</p>
                                                                            </div>
                                                                        </div>

                                                                        {/* Shipping Address */}
                                                                        <div className="p-4 glass rounded-xl">
                                                                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                                                                                <MapPin className="h-4 w-4 text-primary" />
                                                                                Shipping Address
                                                                            </h4>
                                                                            <div className="space-y-1 text-sm">
                                                                                <p className="font-semibold">{selectedOrder.shippingAddress.name}</p>
                                                                                <p className="text-muted-foreground">{selectedOrder.shippingAddress.address}</p>
                                                                                <p className="text-muted-foreground">
                                                                                    {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.pincode}
                                                                                </p>
                                                                                <p className="text-muted-foreground">Phone: {selectedOrder.shippingAddress.phone}</p>
                                                                            </div>
                                                                        </div>

                                                                        {/* Order Items */}
                                                                        <div className="border-t border-border pt-4">
                                                                            <h4 className="font-semibold mb-3">Order Items</h4>
                                                                            <div className="space-y-2">
                                                                                {selectedOrder.items.map((item, idx) => (
                                                                                    <div key={idx} className="flex justify-between p-3 bg-muted/30 rounded-lg">
                                                                                        <div>
                                                                                            <p className="font-medium">{item.name}</p>
                                                                                            <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                                                                                        </div>
                                                                                        <span className="font-bold">₹{item.price.toLocaleString()}</span>
                                                                                    </div>
                                                                                ))}
                                                                                <div className="flex justify-between p-4 bg-primary/10 rounded-lg font-bold text-lg">
                                                                                    <span>Total Amount</span>
                                                                                    <span className="text-primary">₹{selectedOrder.total.toLocaleString()}</span>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </DialogContent>
                                                        </Dialog>

                                                        {order.status === 'shipped' && (
                                                            <Button className="flex-1 sm:flex-none premium-gradient text-white hover:shadow-xl transition-all">
                                                                <Truck className="h-4 w-4 mr-2" />
                                                                Track Order
                                                                <ChevronRight className="h-4 w-4 ml-1" />
                                                            </Button>
                                                        )}

                                                        {order.status === 'delivered' && (
                                                            <Button variant="outline" className="flex-1 sm:flex-none glass border-primary/20 hover:bg-primary/10">
                                                                <Download className="h-4 w-4 mr-2" />
                                                                Download Invoice
                                                            </Button>
                                                        )}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    );
                                })
                            )}
                        </div>
                    </AnimatePresence>
                </div>
            </div>
        </Layout>
    );
};

export default MyOrdersPage;
