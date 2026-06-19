export interface Order {
  id: string;
  orderNumber: string;
  status: 'pending' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';
  customer: string;
  customerEmail: string;
  customerPhone: string;
  vehicle: {
    year: number;
    make: string;
    model: string;
    vin: string;
    color: string;
    type: string;
  };
  pickup: {
    address: string;
    city: string;
    state: string;
    zip: string;
    date: string;
    contact: string;
    phone: string;
    lat: number;
    lng: number;
  };
  delivery: {
    address: string;
    city: string;
    state: string;
    zip: string;
    date: string;
    contact: string;
    phone: string;
    lat: number;
    lng: number;
  };
  driver?: string;
  driverPhone?: string;
  price: number;
  carrierPay: number;
  distance: number;
  createdAt: string;
  updatedAt: string;
  notes: string;
  photos: string[];
  signatureUrl?: string;
  documents: string[];
}

export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  status: 'available' | 'on_route' | 'offline';
  truckType: string;
  licensePlate: string;
  rating: number;
  totalDeliveries: number;
  currentLocation: { lat: number; lng: number; city: string };
  activeOrders: number;
  earnings: number;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
  status: 'active' | 'inactive';
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export const orders: Order[] = [
  {
    id: '1',
    orderNumber: 'SD-2024-0847',
    status: 'in_transit',
    customer: 'AutoMax Dealership',
    customerEmail: 'orders@automax.com',
    customerPhone: '(555) 123-4567',
    vehicle: { year: 2024, make: 'Tesla', model: 'Model Y', vin: '5YJ3E1EA8PF123456', color: 'Pearl White', type: 'SUV' },
    pickup: { address: '1200 S Figueroa St', city: 'Los Angeles', state: 'CA', zip: '90015', date: '2024-12-15', contact: 'Mike Johnson', phone: '(555) 234-5678', lat: 34.0407, lng: -118.2668 },
    delivery: { address: '500 W 2nd St', city: 'Austin', state: 'TX', zip: '78701', date: '2024-12-19', contact: 'Sarah Williams', phone: '(555) 345-6789', lat: 30.2672, lng: -97.7431 },
    driver: 'Marcus Rivera',
    driverPhone: '(555) 444-5555',
    price: 1450,
    carrierPay: 1100,
    distance: 1377,
    createdAt: '2024-12-10T08:30:00Z',
    updatedAt: '2024-12-16T14:22:00Z',
    notes: 'Handle with care - brand new vehicle. No test miles.',
    photos: [],
    documents: ['BOL-0847.pdf', 'Insurance-cert.pdf'],
  },
  {
    id: '2',
    orderNumber: 'SD-2024-0848',
    status: 'picked_up',
    customer: 'Premier Auto Group',
    customerEmail: 'transport@premierauto.com',
    customerPhone: '(555) 987-6543',
    vehicle: { year: 2023, make: 'BMW', model: 'X5', vin: 'WBAJB0C51JB123456', color: 'Carbon Black', type: 'SUV' },
    pickup: { address: '350 5th Ave', city: 'New York', state: 'NY', zip: '10118', date: '2024-12-16', contact: 'David Lee', phone: '(555) 456-7890', lat: 40.7484, lng: -73.9857 },
    delivery: { address: '200 S Michigan Ave', city: 'Chicago', state: 'IL', zip: '60604', date: '2024-12-18', contact: 'Jennifer Park', phone: '(555) 567-8901', lat: 41.8781, lng: -87.6298 },
    driver: 'James Thompson',
    driverPhone: '(555) 555-6666',
    price: 980,
    carrierPay: 750,
    distance: 790,
    createdAt: '2024-12-12T10:15:00Z',
    updatedAt: '2024-12-16T09:45:00Z',
    notes: 'Enclosed transport required.',
    photos: [],
    documents: ['BOL-0848.pdf'],
  },
  {
    id: '3',
    orderNumber: 'SD-2024-0849',
    status: 'delivered',
    customer: 'Coastal Motors',
    customerEmail: 'logistics@coastalmotors.com',
    customerPhone: '(555) 111-2222',
    vehicle: { year: 2024, make: 'Ford', model: 'F-150 Lightning', vin: '1FTFW1E80NFA12345', color: 'Iced Blue Silver', type: 'Truck' },
    pickup: { address: '1000 Woodward Ave', city: 'Detroit', state: 'MI', zip: '48226', date: '2024-12-10', contact: 'Robert Chen', phone: '(555) 678-9012', lat: 42.3314, lng: -83.0458 },
    delivery: { address: '900 S Miami Ave', city: 'Miami', state: 'FL', zip: '33130', date: '2024-12-14', contact: 'Ana Martinez', phone: '(555) 789-0123', lat: 25.7617, lng: -80.1918 },
    driver: 'Carlos Mendez',
    driverPhone: '(555) 666-7777',
    price: 1680,
    carrierPay: 1300,
    distance: 1380,
    createdAt: '2024-12-08T14:00:00Z',
    updatedAt: '2024-12-14T16:30:00Z',
    notes: 'Delivered successfully. Minor road dust on arrival.',
    photos: [],
    signatureUrl: 'sig_003.png',
    documents: ['BOL-0849.pdf', 'Delivery-receipt.pdf'],
  },
  {
    id: '4',
    orderNumber: 'SD-2024-0850',
    status: 'pending',
    customer: 'Valley Auto Sales',
    customerEmail: 'dispatch@valleyauto.com',
    customerPhone: '(555) 333-4444',
    vehicle: { year: 2024, make: 'Mercedes-Benz', model: 'GLE 450', vin: 'W1N1639871A123456', color: 'Selenite Grey', type: 'SUV' },
    pickup: { address: '100 Peachtree St NW', city: 'Atlanta', state: 'GA', zip: '30303', date: '2024-12-20', contact: 'Tom Baker', phone: '(555) 890-1234', lat: 33.7490, lng: -84.3880 },
    delivery: { address: '1300 Pennsylvania Ave', city: 'Washington', state: 'DC', zip: '20004', date: '2024-12-23', contact: 'Lisa Wong', phone: '(555) 901-2345', lat: 38.8951, lng: -77.0364 },
    price: 890,
    carrierPay: 680,
    distance: 640,
    createdAt: '2024-12-16T11:00:00Z',
    updatedAt: '2024-12-16T11:00:00Z',
    notes: 'VIP customer - priority handling.',
    photos: [],
    documents: ['BOL-0850.pdf'],
  },
  {
    id: '5',
    orderNumber: 'SD-2024-0851',
    status: 'assigned',
    customer: 'Pacific Auto Exchange',
    customerEmail: 'ops@pacificauto.com',
    customerPhone: '(555) 222-3333',
    vehicle: { year: 2023, make: 'Porsche', model: '911 Carrera', vin: 'WP0AB29991S123456', color: 'Guards Red', type: 'Coupe' },
    pickup: { address: '600 Pine St', city: 'Seattle', state: 'WA', zip: '98101', date: '2024-12-18', contact: 'Kevin White', phone: '(555) 012-3456', lat: 47.6062, lng: -122.3321 },
    delivery: { address: '865 Market St', city: 'San Francisco', state: 'CA', zip: '94103', date: '2024-12-20', contact: 'Rachel Green', phone: '(555) 123-4567', lat: 37.7749, lng: -122.4194 },
    driver: 'Elena Vasquez',
    driverPhone: '(555) 777-8888',
    price: 1200,
    carrierPay: 920,
    distance: 808,
    createdAt: '2024-12-14T09:30:00Z',
    updatedAt: '2024-12-16T07:15:00Z',
    notes: 'Enclosed transport only. High-value vehicle.',
    photos: [],
    documents: ['BOL-0851.pdf', 'Insurance-cert.pdf', 'Vehicle-inspection.pdf'],
  },
  {
    id: '6',
    orderNumber: 'SD-2024-0852',
    status: 'in_transit',
    customer: 'Sunrise Auto Mall',
    customerEmail: 'transport@sunriseauto.com',
    customerPhone: '(555) 444-5555',
    vehicle: { year: 2024, make: 'Chevrolet', model: 'Corvette Z06', vin: '1G1YC2D47P5123456', color: 'Torch Red', type: 'Coupe' },
    pickup: { address: '1 Infinite Loop', city: 'Cupertino', state: 'CA', zip: '95014', date: '2024-12-14', contact: 'Alan Brooks', phone: '(555) 234-5678', lat: 37.332, lng: -122.031 },
    delivery: { address: '3500 Las Vegas Blvd', city: 'Las Vegas', state: 'NV', zip: '89109', date: '2024-12-17', contact: 'Diana Ross', phone: '(555) 345-6789', lat: 36.1699, lng: -115.1398 },
    driver: 'Marcus Rivera',
    driverPhone: '(555) 444-5555',
    price: 750,
    carrierPay: 580,
    distance: 420,
    createdAt: '2024-12-12T16:00:00Z',
    updatedAt: '2024-12-15T11:30:00Z',
    notes: 'Corvette must be loaded last for easy access.',
    photos: [],
    documents: ['BOL-0852.pdf'],
  },
  {
    id: '7',
    orderNumber: 'SD-2024-0853',
    status: 'pending',
    customer: 'Elite Motors',
    customerEmail: 'logistics@elitemotors.com',
    customerPhone: '(555) 666-7777',
    vehicle: { year: 2024, make: 'Audi', model: 'RS e-tron GT', vin: 'WUAEZXF18P1234567', color: 'Daytona Grey', type: 'Sedan' },
    pickup: { address: '700 Clark Ave', city: 'St. Louis', state: 'MO', zip: '63102', date: '2024-12-22', contact: 'Paul Kim', phone: '(555) 456-7890', lat: 38.6270, lng: -90.1994 },
    delivery: { address: '1500 Sugar Bowl Dr', city: 'New Orleans', state: 'LA', zip: '70112', date: '2024-12-25', contact: 'Marie Dupont', phone: '(555) 567-8901', lat: 29.9511, lng: -90.0715 },
    price: 1050,
    carrierPay: 810,
    distance: 680,
    createdAt: '2024-12-16T13:45:00Z',
    updatedAt: '2024-12-16T13:45:00Z',
    notes: 'Electric vehicle - ensure charging at destination.',
    photos: [],
    documents: ['BOL-0853.pdf'],
  },
  {
    id: '8',
    orderNumber: 'SD-2024-0854',
    status: 'delivered',
    customer: 'AutoMax Dealership',
    customerEmail: 'orders@automax.com',
    customerPhone: '(555) 123-4567',
    vehicle: { year: 2023, make: 'Toyota', model: 'Supra', vin: 'WZ1DB4C06PW123456', color: 'Renaissance Red', type: 'Coupe' },
    pickup: { address: '123 Main St', city: 'Dallas', state: 'TX', zip: '75201', date: '2024-12-05', contact: 'Jim Bradley', phone: '(555) 678-9012', lat: 32.7767, lng: -96.7970 },
    delivery: { address: '456 Oak Ave', city: 'Phoenix', state: 'AZ', zip: '85004', date: '2024-12-08', contact: 'Sandra Lee', phone: '(555) 789-0123', lat: 33.4484, lng: -112.0740 },
    driver: 'James Thompson',
    driverPhone: '(555) 555-6666',
    price: 820,
    carrierPay: 630,
    distance: 1065,
    createdAt: '2024-12-03T07:00:00Z',
    updatedAt: '2024-12-08T15:00:00Z',
    notes: 'Delivered on time. Customer satisfied.',
    photos: [],
    signatureUrl: 'sig_008.png',
    documents: ['BOL-0854.pdf', 'Delivery-receipt.pdf'],
  },
];

export const drivers: Driver[] = [
  {
    id: '1',
    name: 'Marcus Rivera',
    email: 'marcus.rivera@carrier.com',
    phone: '(555) 444-5555',
    avatar: 'MR',
    status: 'on_route',
    truckType: 'Open 8-car hauler',
    licensePlate: 'TX-4829-HK',
    rating: 4.9,
    totalDeliveries: 342,
    currentLocation: { lat: 32.2217, lng: -110.9265, city: 'Tucson, AZ' },
    activeOrders: 2,
    earnings: 48750,
  },
  {
    id: '2',
    name: 'James Thompson',
    email: 'james.thompson@carrier.com',
    phone: '(555) 555-6666',
    avatar: 'JT',
    status: 'on_route',
    truckType: 'Enclosed 3-car trailer',
    licensePlate: 'NY-7391-DL',
    rating: 4.8,
    totalDeliveries: 287,
    currentLocation: { lat: 40.4406, lng: -79.9959, city: 'Pittsburgh, PA' },
    activeOrders: 1,
    earnings: 41200,
  },
  {
    id: '3',
    name: 'Elena Vasquez',
    email: 'elena.vasquez@carrier.com',
    phone: '(555) 777-8888',
    avatar: 'EV',
    status: 'available',
    truckType: 'Enclosed 2-car trailer',
    licensePlate: 'WA-2156-KP',
    rating: 5.0,
    totalDeliveries: 198,
    currentLocation: { lat: 47.6062, lng: -122.3321, city: 'Seattle, WA' },
    activeOrders: 1,
    earnings: 31400,
  },
  {
    id: '4',
    name: 'Carlos Mendez',
    email: 'carlos.mendez@carrier.com',
    phone: '(555) 666-7777',
    avatar: 'CM',
    status: 'available',
    truckType: 'Open 6-car hauler',
    licensePlate: 'FL-8834-WZ',
    rating: 4.7,
    totalDeliveries: 415,
    currentLocation: { lat: 25.7617, lng: -80.1918, city: 'Miami, FL' },
    activeOrders: 0,
    earnings: 56800,
  },
  {
    id: '5',
    name: 'Derek Washington',
    email: 'derek.washington@carrier.com',
    phone: '(555) 888-9999',
    avatar: 'DW',
    status: 'offline',
    truckType: 'Flatbed trailer',
    licensePlate: 'CA-5521-MN',
    rating: 4.6,
    totalDeliveries: 156,
    currentLocation: { lat: 34.0522, lng: -118.2437, city: 'Los Angeles, CA' },
    activeOrders: 0,
    earnings: 22100,
  },
  {
    id: '6',
    name: 'Lisa Chen',
    email: 'lisa.chen@carrier.com',
    phone: '(555) 111-0000',
    avatar: 'LC',
    status: 'on_route',
    truckType: 'Open 5-car hauler',
    licensePlate: 'IL-3317-RB',
    rating: 4.9,
    totalDeliveries: 263,
    currentLocation: { lat: 39.7392, lng: -104.9903, city: 'Denver, CO' },
    activeOrders: 1,
    earnings: 37650,
  },
];

export const customers: Customer[] = [
  { id: '1', name: 'Mike Johnson', company: 'AutoMax Dealership', email: 'orders@automax.com', phone: '(555) 123-4567', totalOrders: 47, totalSpent: 62400, joinDate: '2023-03-15', status: 'active' },
  { id: '2', name: 'Sarah Williams', company: 'Premier Auto Group', email: 'transport@premierauto.com', phone: '(555) 987-6543', totalOrders: 31, totalSpent: 41800, joinDate: '2023-06-22', status: 'active' },
  { id: '3', name: 'Robert Chen', company: 'Coastal Motors', email: 'logistics@coastalmotors.com', phone: '(555) 111-2222', totalOrders: 23, totalSpent: 34500, joinDate: '2023-09-10', status: 'active' },
  { id: '4', name: 'Tom Baker', company: 'Valley Auto Sales', email: 'dispatch@valleyauto.com', phone: '(555) 333-4444', totalOrders: 15, totalSpent: 18900, joinDate: '2024-01-08', status: 'active' },
  { id: '5', name: 'Kevin White', company: 'Pacific Auto Exchange', email: 'ops@pacificauto.com', phone: '(555) 222-3333', totalOrders: 38, totalSpent: 52100, joinDate: '2023-05-14', status: 'active' },
  { id: '6', name: 'Paul Kim', company: 'Elite Motors', email: 'logistics@elitemotors.com', phone: '(555) 666-7777', totalOrders: 8, totalSpent: 9600, joinDate: '2024-07-20', status: 'inactive' },
  { id: '7', name: 'Diana Ross', company: 'Sunrise Auto Mall', email: 'transport@sunriseauto.com', phone: '(555) 444-5555', totalOrders: 19, totalSpent: 24300, joinDate: '2024-02-11', status: 'active' },
];

export const notifications: Notification[] = [
  { id: '1', type: 'success', title: 'Order Delivered', message: 'SD-2024-0849 has been delivered to Miami, FL. Signature captured.', time: '2 hours ago', read: false },
  { id: '2', type: 'info', title: 'Driver Assigned', message: 'Elena Vasquez assigned to SD-2024-0851 (Seattle → San Francisco).', time: '4 hours ago', read: false },
  { id: '3', type: 'warning', title: 'Pickup Delay', message: 'SD-2024-0848 pickup delayed by 2 hours due to weather in New York.', time: '5 hours ago', read: true },
  { id: '4', type: 'info', title: 'New Order', message: 'AutoMax Dealership placed a new order SD-2024-0847.', time: '1 day ago', read: true },
  { id: '5', type: 'success', title: 'Payment Received', message: '$1,680 payment received for SD-2024-0849 from Coastal Motors.', time: '1 day ago', read: true },
  { id: '6', type: 'error', title: 'Document Missing', message: 'Insurance certificate missing for order SD-2024-0850.', time: '2 days ago', read: true },
];

export const revenueData = [
  { month: 'Jul', revenue: 42000, orders: 32, expenses: 28000 },
  { month: 'Aug', revenue: 48000, orders: 38, expenses: 31000 },
  { month: 'Sep', revenue: 52000, orders: 41, expenses: 33000 },
  { month: 'Oct', revenue: 61000, orders: 48, expenses: 38000 },
  { month: 'Nov', revenue: 55000, orders: 44, expenses: 35000 },
  { month: 'Dec', revenue: 68000, orders: 52, expenses: 41000 },
];

export const orderStatusData = [
  { name: 'Delivered', value: 156, color: '#10b981' },
  { name: 'In Transit', value: 23, color: '#3b82f6' },
  { name: 'Picked Up', value: 12, color: '#8b5cf6' },
  { name: 'Assigned', value: 8, color: '#f59e0b' },
  { name: 'Pending', value: 15, color: '#6b7280' },
];

export const topRoutes = [
  { from: 'Los Angeles, CA', to: 'Houston, TX', count: 34, avgPrice: 1280 },
  { from: 'New York, NY', to: 'Chicago, IL', count: 28, avgPrice: 950 },
  { from: 'Miami, FL', to: 'Atlanta, GA', count: 22, avgPrice: 720 },
  { from: 'Detroit, MI', to: 'Dallas, TX', count: 19, avgPrice: 1150 },
  { from: 'Seattle, WA', to: 'San Francisco, CA', count: 16, avgPrice: 890 },
];
