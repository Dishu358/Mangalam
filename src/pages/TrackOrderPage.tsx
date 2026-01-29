import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Truck, CheckCircle2, Clock, MapPin, Search, Box, Home } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface OrderTimeline {
  status: string;
  date: string;
  description: string;
  location?: string;
}

interface Order {
  id: string;
  items: Array<{ product: { name: string; images: string[] }; quantity: number }>;
  total: number;
  status: string;
  createdAt: string;
  address: {
    fullName: string;
    city: string;
    state: string;
  };
  timeline: OrderTimeline[];
}

const statusSteps = [
  { key: 'confirmed', label: 'Order Confirmed', icon: CheckCircle2 },
  { key: 'processing', label: 'Processing', icon: Box },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: MapPin },
  { key: 'delivered', label: 'Delivered', icon: Home },
];

const TrackOrderPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get('orderId') || '');
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get('orderId')) {
      handleSearch();
    }
  }, []);

  const handleSearch = async () => {
    if (!orderId.trim()) return;
    
    setIsLoading(true);
    setSearched(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const orders = JSON.parse(localStorage.getItem('mangalam-orders') || '[]');
    const foundOrder = orders.find((o: Order) => o.id === orderId.trim());

    if (foundOrder) {
      // Simulate more timeline entries for demo
      const enhancedTimeline = [
        ...foundOrder.timeline,
        ...(foundOrder.timeline.length === 1 ? [
          { 
            status: 'processing', 
            date: new Date(Date.now() + 3600000).toISOString(), 
            description: 'Order is being processed',
            location: 'Mangalam Plastics Warehouse, Haryana'
          },
        ] : [])
      ];
      setOrder({ ...foundOrder, timeline: enhancedTimeline });
    } else {
      setOrder(null);
    }

    setIsLoading(false);
  };

  const getCurrentStep = () => {
    if (!order) return -1;
    const statusIndex = statusSteps.findIndex(step => step.key === order.status);
    return statusIndex >= 0 ? statusIndex : 0;
  };

  const currentStep = getCurrentStep();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Track Your Order</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Enter your order ID to track the status and location of your order
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-lg mx-auto mb-12"
        >
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Enter Order ID (e.g., MP12345678)"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10 h-12 text-lg"
              />
            </div>
            <Button onClick={handleSearch} size="lg" disabled={isLoading}>
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                />
              ) : (
                <>
                  <Search className="h-5 w-5 mr-2" />
                  Track
                </>
              )}
            </Button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center py-16"
            >
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Package className="h-16 w-16 text-primary" />
                </motion.div>
                <p className="text-muted-foreground">Searching for your order...</p>
              </div>
            </motion.div>
          )}

          {!isLoading && searched && !order && (
            <motion.div
              key="not-found"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="h-12 w-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Order Not Found</h2>
              <p className="text-muted-foreground">
                We couldn't find an order with ID "{orderId}". Please check and try again.
              </p>
            </motion.div>
          )}

          {!isLoading && order && (
            <motion.div
              key="order-found"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Order Status Card */}
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl">Order #{order.id}</CardTitle>
                      <p className="text-muted-foreground">
                        Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">₹{order.total.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">{order.items.length} item(s)</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Progress Steps */}
                  <div className="relative py-8">
                    {/* Progress Line */}
                    <div className="absolute top-[60px] left-0 right-0 h-1 bg-muted hidden md:block">
                      <motion.div
                        className="h-full bg-primary"
                        initial={{ width: '0%' }}
                        animate={{ width: `${(currentStep / (statusSteps.length - 1)) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 relative">
                      {statusSteps.map((step, index) => {
                        const isCompleted = index <= currentStep;
                        const isCurrent = index === currentStep;
                        const StepIcon = step.icon;

                        return (
                          <motion.div
                            key={step.key}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + index * 0.1 }}
                            className="flex flex-col items-center text-center"
                          >
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                              className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center mb-3 ${
                                isCompleted
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-muted text-muted-foreground'
                              } ${isCurrent ? 'ring-4 ring-primary/30' : ''}`}
                            >
                              <StepIcon className="h-6 w-6" />
                              {isCurrent && (
                                <motion.span
                                  className="absolute inset-0 rounded-full border-2 border-primary"
                                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
                                  transition={{ repeat: Infinity, duration: 2 }}
                                />
                              )}
                            </motion.div>
                            <span className={`text-sm font-medium ${
                              isCompleted ? 'text-foreground' : 'text-muted-foreground'
                            }`}>
                              {step.label}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="mt-8 border-t pt-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Order Timeline
                    </h3>
                    <div className="space-y-4">
                      {order.timeline.slice().reverse().map((event, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          className="flex gap-4"
                        >
                          <div className="flex flex-col items-center">
                            <div className={`w-3 h-3 rounded-full ${
                              index === 0 ? 'bg-primary' : 'bg-muted-foreground/30'
                            }`} />
                            {index < order.timeline.length - 1 && (
                              <div className="w-0.5 h-full bg-muted-foreground/30 my-1" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <p className="font-medium capitalize">
                              {event.description}
                            </p>
                            {event.location && (
                              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                <MapPin className="h-3 w-3" />
                                {event.location}
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(event.date).toLocaleString('en-IN', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Delivery Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium">{order.address.fullName}</p>
                  <p className="text-muted-foreground">
                    {order.address.city}, {order.address.state}
                  </p>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        className="flex items-center gap-4"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-medium">{item.product.name}</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
};

export default TrackOrderPage;
