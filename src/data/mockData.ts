export type FuelStatus = 'In Stock' | 'Low Stock' | 'Critical' | 'Out of Stock'
export type Fuel = { id: string; name: string; price: number; stock: number; minimum: number; capacity: number; supplier: string; updated: string; status: FuelStatus }
export type Customer = { id: string; name: string; phone: string; email: string; vehicle: string; vehicleType: string; preference: string; visits: number; spent: number; lastVisit: string; status: string }
export type Employee = { id: string; name: string; phone: string; email: string; position: string; shift: string; joining: string; status: string; attendance: number }
export type Supplier = { id: string; name: string; contact: string; phone: string; email: string; address: string; fuelType: string; delivery: string; status: string }
export type Sale = { id: string; date: string; customer: string; fuel: string; quantity: number; price: number; total: number; payment: string; staff: string; status: string }
export type Notice = { id: string; title: string; body: string; time: string; type: 'warning' | 'success' | 'info'; read: boolean }

export const initialFuels: Fuel[] = [
  { id: 'F-001', name: 'Petrol', price: 94.72, stock: 8450, minimum: 2500, capacity: 12000, supplier: 'Indian Oil Corporation', updated: 'Today, 10:24 AM', status: 'In Stock' },
  { id: 'F-002', name: 'Diesel', price: 87.62, stock: 2180, minimum: 2500, capacity: 14000, supplier: 'Bharat Petroleum', updated: 'Today, 10:18 AM', status: 'Low Stock' },
  { id: 'F-003', name: 'Premium Petrol', price: 103.45, stock: 4690, minimum: 1500, capacity: 7000, supplier: 'Indian Oil Corporation', updated: 'Yesterday, 6:10 PM', status: 'In Stock' },
  { id: 'F-004', name: 'CNG', price: 76.59, stock: 780, minimum: 1200, capacity: 5000, supplier: 'Gujarat Gas', updated: 'Today, 8:35 AM', status: 'Critical' },
]

export const initialCustomers: Customer[] = [
  { id: 'CUS-1024', name: 'Aarav Mehta', phone: '+91 98765 41025', email: 'aarav.m@meridian.in', vehicle: 'GJ 01 RS 2384', vehicleType: 'SUV', preference: 'Premium Petrol', visits: 42, spent: 68520, lastVisit: 'Today, 9:42 AM', status: 'Active' },
  { id: 'CUS-1023', name: 'Kavya Shah', phone: '+91 98251 62847', email: 'kavya.shah@email.com', vehicle: 'GJ 05 JM 9012', vehicleType: 'Sedan', preference: 'Petrol', visits: 27, spent: 34180, lastVisit: 'Today, 8:14 AM', status: 'Active' },
  { id: 'CUS-1022', name: 'Rohan Patel', phone: '+91 99091 81901', email: 'rohan.p@transway.in', vehicle: 'GJ 27 BD 4830', vehicleType: 'Truck', preference: 'Diesel', visits: 68, spent: 148620, lastVisit: 'Yesterday, 7:18 PM', status: 'Active' },
  { id: 'CUS-1021', name: 'Neha Joshi', phone: '+91 98980 22458', email: 'neha.j@email.com', vehicle: 'GJ 01 TZ 7021', vehicleType: 'Hatchback', preference: 'Petrol', visits: 9, spent: 9540, lastVisit: '18 Aug, 4:12 PM', status: 'Inactive' },
]

export const initialEmployees: Employee[] = [
  { id: 'EMP-001', name: 'Vikram Desai', phone: '+91 98760 17560', email: 'vikram.d@fuelsense.in', position: 'Station Manager', shift: 'General', joining: '12 Jan 2022', status: 'Active', attendance: 98 },
  { id: 'EMP-002', name: 'Sanjay Rathod', phone: '+91 98981 12044', email: 'sanjay.r@fuelsense.in', position: 'Fuel Attendant', shift: 'Morning', joining: '08 Mar 2023', status: 'Active', attendance: 94 },
  { id: 'EMP-003', name: 'Farhan Sheikh', phone: '+91 99130 50190', email: 'farhan.s@fuelsense.in', position: 'Cashier', shift: 'Evening', joining: '18 Sep 2023', status: 'Active', attendance: 96 },
  { id: 'EMP-004', name: 'Riya Bhatt', phone: '+91 98242 90011', email: 'riya.b@fuelsense.in', position: 'Fuel Attendant', shift: 'Night', joining: '22 Feb 2024', status: 'Leave', attendance: 89 },
]

export const initialSuppliers: Supplier[] = [
  { id: 'SUP-001', name: 'Indian Oil Corporation', contact: 'Dhruv Kapoor', phone: '+91 98740 12001', email: 'supply.west@iocl.in', address: 'Naroda, Ahmedabad', fuelType: 'Petrol, Premium Petrol', delivery: '19 Aug 2026', status: 'Active' },
  { id: 'SUP-002', name: 'Bharat Petroleum', contact: 'Mihir Nair', phone: '+91 98989 76120', email: 'gujarat@bharatpetroleum.in', address: 'Aslali, Ahmedabad', fuelType: 'Diesel', delivery: '18 Aug 2026', status: 'Active' },
  { id: 'SUP-003', name: 'Gujarat Gas', contact: 'Anjali Trivedi', phone: '+91 98192 66405', email: 'retail@gujaratgas.in', address: 'Vastral, Ahmedabad', fuelType: 'CNG', delivery: '15 Aug 2026', status: 'Active' },
]

export const initialSales: Sale[] = [
  { id: 'TXN-86421', date: '21 Aug, 10:31 AM', customer: 'Aarav Mehta', fuel: 'Premium Petrol', quantity: 38.5, price: 103.45, total: 3983, payment: 'UPI', staff: 'Sanjay Rathod', status: 'Completed' },
  { id: 'TXN-86420', date: '21 Aug, 10:12 AM', customer: 'Walk-in Customer', fuel: 'Diesel', quantity: 62, price: 87.62, total: 5432, payment: 'Card', staff: 'Farhan Sheikh', status: 'Completed' },
  { id: 'TXN-86419', date: '21 Aug, 9:54 AM', customer: 'Kavya Shah', fuel: 'Petrol', quantity: 25, price: 94.72, total: 2368, payment: 'Cash', staff: 'Sanjay Rathod', status: 'Completed' },
  { id: 'TXN-86418', date: '21 Aug, 9:32 AM', customer: 'Rohan Patel', fuel: 'Diesel', quantity: 90, price: 87.62, total: 7886, payment: 'UPI', staff: 'Farhan Sheikh', status: 'Completed' },
]

export const initialNotices: Notice[] = [
  { id: 'N-01', title: 'CNG stock is critical', body: 'Only 780 L remaining. Create a purchase order soon.', time: '12 min ago', type: 'warning', read: false },
  { id: 'N-02', title: 'New payment received', body: '₹3,983 received via UPI for TXN-86421.', time: '28 min ago', type: 'success', read: false },
  { id: 'N-03', title: 'Attendance reminder', body: 'Two evening shift attendance records are pending.', time: '1 hr ago', type: 'info', read: true },
]
