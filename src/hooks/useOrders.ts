import { useState, useEffect } from 'react';
import { mockOrders } from '@/data/orders';

const STORAGE_KEY = 'mangalam-orders';

export interface StoredOrder {
  id: string;
  userId?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  shippingAddress?: string;
  address?: {
    fullName: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: any[];
  subtotal?: number;
  shipping?: number;
  tax?: number;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod?: 'cod' | 'online';
  createdAt: string;
  updatedAt: string;
  timeline?: Array<{
    status: string;
    date: string;
    description: string;
  }>;
}

export const useOrders = () => {
  const [orders, setOrders] = useState<StoredOrder[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const storedOrders = JSON.parse(stored);
        // Merge with mock orders, avoiding duplicates
        const allOrders: StoredOrder[] = [...mockOrders.map(o => ({
          ...o,
          paymentMethod: 'online' as const,
        }))];
        
        storedOrders.forEach((order: StoredOrder) => {
          if (!allOrders.find(o => o.id === order.id)) {
            allOrders.push(order);
          }
        });
        
        // Sort by date, newest first
        allOrders.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        
        setOrders(allOrders);
      } catch {
        setOrders(mockOrders.map(o => ({ ...o, paymentMethod: 'online' as const })) as StoredOrder[]);
      }
    } else {
      setOrders(mockOrders.map(o => ({ ...o, paymentMethod: 'online' as const })) as StoredOrder[]);
    }
  };

  const updateOrderStatus = (orderId: string, status: StoredOrder['status']) => {
    const updatedOrders = orders.map((order) => {
      if (order.id === orderId) {
        const updatedOrder = {
          ...order,
          status,
          updatedAt: new Date().toISOString(),
          timeline: [
            ...(order.timeline || []),
            {
              status,
              date: new Date().toISOString(),
              description: `Order ${status}`,
            },
          ],
        };
        return updatedOrder;
      }
      return order;
    });

    setOrders(updatedOrders);
    
    // Save only non-mock orders to localStorage
    const storedOrders = updatedOrders.filter(
      o => !mockOrders.find(m => m.id === o.id)
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storedOrders));
  };

  const updatePaymentStatus = (orderId: string, paymentStatus: StoredOrder['paymentStatus']) => {
    const updatedOrders = orders.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          paymentStatus,
          updatedAt: new Date().toISOString(),
        };
      }
      return order;
    });

    setOrders(updatedOrders);
    
    const storedOrders = updatedOrders.filter(
      o => !mockOrders.find(m => m.id === o.id)
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storedOrders));
  };

  const getOrderById = (orderId: string) => {
    return orders.find((o) => o.id === orderId);
  };

  const getOrdersByStatus = (status: StoredOrder['status']) => {
    return orders.filter((o) => o.status === status);
  };

  const getStats = () => {
    return {
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
      pendingOrders: orders.filter((o) => o.status === 'pending').length,
      deliveredOrders: orders.filter((o) => o.status === 'delivered').length,
      paidOrders: orders.filter((o) => o.paymentStatus === 'paid').length,
      codOrders: orders.filter((o) => o.paymentMethod === 'cod').length,
      onlineOrders: orders.filter((o) => o.paymentMethod === 'online').length,
    };
  };

  return {
    orders,
    updateOrderStatus,
    updatePaymentStatus,
    getOrderById,
    getOrdersByStatus,
    getStats,
    refreshOrders: loadOrders,
  };
};
