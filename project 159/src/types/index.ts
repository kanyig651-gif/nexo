export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role: 'customer' | 'station_owner';
  phoneNumber?: string;
  address?: string;
}

export interface GasStation {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  email: string;
  rating: number;
  isOpen: boolean;
  gasTypes: GasType[];
  ownerId: string;
  operatingHours: {
    open: string;
    close: string;
  };
}

export interface GasType {
  type: 'cooking' | 'welding' | 'oxygen';
  sizes: GasSize[];
}

export interface GasSize {
  size: string;
  price: number;
  stock: number;
}

export interface Order {
  id: string;
  customerId: string;
  stationId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'in_progress' | 'delivered' | 'cancelled';
  orderDate: Date;
  deliveryAddress: string;
  paymentMethod: 'stripe' | 'mpesa';
  paymentStatus: 'pending' | 'completed' | 'failed';
}

export interface OrderItem {
  gasType: 'cooking' | 'welding' | 'oxygen';
  size: string;
  quantity: number;
  price: number;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
}