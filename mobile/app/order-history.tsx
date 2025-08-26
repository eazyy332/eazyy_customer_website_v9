import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { router } from 'expo-router';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Screen from '../components/ui/Screen';
import { supabase } from '../lib/supabase';
import Section from '../components/ui/Section';

type OrderStatus = 'pending' | 'processing' | 'ready' | 'delivered' | 'cancelled';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  category: string;
}

interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  orderDate: string;
  deliveryDate?: string;
  pickupAddress: string;
  deliveryAddress: string;
  paymentMethod: string;
  specialInstructions?: string;
}

async function fetchOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id,
      order_number,
      status,
      total_amount,
      created_at,
      delivery_date,
      shipping_address,
      payment_method,
      order_items (id, product_name, quantity, unit_price)
    `)
    .order('created_at', { ascending: false })
    .limit(50);
  if (error) throw error;
  return (data || []).map((o: any) => ({
    id: o.id,
    orderNumber: o.order_number || o.id,
    status: mapStatus(o.status),
    items: (o.order_items || []).map((it: any) => ({
      id: it.id,
      name: it.product_name,
      quantity: Number(it.quantity || 1),
      price: Number(it.unit_price || 0),
      category: 'service'
    })),
    total: Number(o.total_amount || 0),
    orderDate: o.created_at,
    deliveryDate: o.delivery_date || undefined,
    pickupAddress: o.shipping_address || '',
    deliveryAddress: o.shipping_address || '',
    paymentMethod: o.payment_method || 'Card'
  }));
}

function mapStatus(s: string): OrderStatus {
  switch (s) {
    case 'pending': return 'processing';
    case 'processing': return 'processing';
    case 'ready_for_delivery': return 'ready';
    case 'delivered': return 'delivered';
    case 'cancelled': return 'cancelled';
    default: return 'processing';
  }
}

export default function OrderHistoryScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<OrderStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (status: OrderStatus): 'primary' | 'success' | 'warning' | 'neutral' => {
    switch (status) {
      case 'pending': return 'warning';
      case 'processing': return 'primary';
      case 'ready': return 'success';
      case 'delivered': return 'success';
      case 'cancelled': return 'neutral';
      default: return 'neutral';
    }
  };

  const getStatusText = (status: OrderStatus): string => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'processing': return 'In Progress';
      case 'ready': return 'Ready for Pickup';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const filteredOrders = orders
    .filter(order => selectedFilter === 'all' || order.status === selectedFilter)
    .filter(order => 
      searchQuery === '' || 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    );

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        setLoading(true);
        const data = await fetchOrders();
        if (isMounted) setOrders(data);
      } catch (e: any) {
        if (isMounted) setError(e?.message || 'Failed to load orders');
      } finally {
        if (isMounted) setLoading(false);
      }
    })();
    return () => { isMounted = false; };
  }, []);

  const filters: Array<{label: string, value: OrderStatus | 'all'}> = [
    { label: 'All', value: 'all' },
    { label: 'Processing', value: 'processing' },
    { label: 'Ready', value: 'ready' },
    { label: 'Delivered', value: 'delivered' }
  ];

  return (
    <Screen title="Order History">
      <Section>
        {error ? (
          <View className="bg-red-50 border border-red-200 rounded-2xl p-3 mb-4">
            <Text className="text-red-700">{error}</Text>
          </View>
        ) : null}
        {/* Search Bar */}
        <View className="bg-muted rounded-2xl px-4 py-3 mb-4 flex-row items-center">
          <Icon name="search" size={20} color="#9CA3AF" />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search orders by number or items..."
            className="flex-1 ml-3 text-foreground"
            placeholderTextColor="#9CA3AF"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon name="close" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-2">
          <View className="flex-row gap-2 pb-2">
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter.value}
                onPress={() => setSelectedFilter(filter.value)}
                className={`px-4 py-2 rounded-full border ${
                  selectedFilter === filter.value
                    ? 'bg-primary border-primary'
                    : 'bg-transparent border-border'
                }`}
              >
                <Text className={`font-medium ${
                  selectedFilter === filter.value
                    ? 'text-white'
                    : 'text-muted-foreground'
                }`}>
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </Section>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">
          {loading ? (
            <View className="items-center py-20">
              <View className="w-24 h-24 bg-muted rounded-full items-center justify-center mb-4" />
              <Text className="text-muted-foreground">Loading orders...</Text>
            </View>
          ) : filteredOrders.length === 0 ? (
            <View className="items-center py-20">
              <View className="w-24 h-24 bg-muted rounded-full items-center justify-center mb-4">
                <Icon name="history" size={32} color="#9CA3AF" />
              </View>
              <Text className="text-xl font-semibold text-foreground mb-2">No orders found</Text>
              <Text className="text-muted-foreground text-center mb-6">
                {selectedFilter === 'all' 
                  ? "You haven't placed any orders yet. Start your first order today!"
                  : `No ${selectedFilter} orders found.`
                }
              </Text>
              {selectedFilter === 'all' && (
                <Button variant="primary" onPress={() => router.push('/services')}>
                  Start First Order
                </Button>
              )}
            </View>
          ) : (
            <View className="gap-4">
              {filteredOrders.map((order) => (
                <Card key={order.id} variant="default" className="p-0">
                  <TouchableOpacity 
                    onPress={() => {
                      // Navigate to order tracking
                      router.push({ pathname: '/order-tracking', params: { orderId: order.id } });
                    }}
                    className="p-4"
                  >
                    {/* Order Header */}
                    <View className="flex-row items-center justify-between mb-3">
                      <View>
                        <Text className="font-bold text-foreground text-lg">
                          {order.orderNumber}
                        </Text>
                        <Text className="text-muted-foreground text-sm">
                          Ordered {new Date(order.orderDate).toLocaleDateString()}
                        </Text>
                      </View>
                      <Badge variant={getStatusColor(order.status)}>
                        {getStatusText(order.status)}
                      </Badge>
                    </View>

                    {/* Order Items Summary */}
                    <View className="mb-4">
                      <Text className="text-muted-foreground text-sm mb-2">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </Text>
                      <View className="gap-1">
                        {order.items.slice(0, 2).map((item) => (
                          <Text key={item.id} className="text-foreground text-sm">
                            {item.quantity}× {item.name}
                          </Text>
                        ))}
                        {order.items.length > 2 && (
                          <Text className="text-muted-foreground text-sm">
                            +{order.items.length - 2} more item{order.items.length - 2 !== 1 ? 's' : ''}
                          </Text>
                        )}
                      </View>
                    </View>

                    {/* Order Total */}
                    <View className="flex-row items-center justify-between mb-4">
                      <Text className="text-muted-foreground">Total</Text>
                      <Text className="font-bold text-foreground text-lg">
                        €{order.total.toFixed(2)}
                      </Text>
                    </View>

                    {/* Delivery Info */}
                    {order.deliveryDate && (
                      <View className="bg-accent/20 rounded-lg p-3 mb-4">
                        <Text className="text-accent-foreground text-sm font-medium">
                          Delivered on {new Date(order.deliveryDate).toLocaleDateString()}
                        </Text>
                      </View>
                    )}

                    {/* Quick Actions */}
                    <View className="flex-row gap-2 pt-2 border-t border-border">
                      <TouchableOpacity 
                        className="flex-1 bg-primary/10 py-2 rounded-lg"
                        onPress={() => {
                          // Reorder functionality
                          router.push('/services');
                        }}
                      >
                        <Text className="text-primary text-center font-medium text-sm">
                          Reorder
                        </Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity 
                        className="flex-1 bg-muted py-2 rounded-lg"
                        onPress={() => {
                          // View receipt
                        }}
                      >
                        <Text className="text-foreground text-center font-medium text-sm">
                          View Receipt
                        </Text>
                      </TouchableOpacity>

                      {order.status === 'delivered' && (
                        <TouchableOpacity 
                          className="flex-1 bg-accent/20 py-2 rounded-lg"
                          onPress={() => {
                            router.push({ pathname: '/order-rating', params: { orderId: order.id } });
                          }}
                        >
                          <Text className="text-accent-foreground text-center font-medium text-sm">
                            Rate Order
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </TouchableOpacity>
                </Card>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}
