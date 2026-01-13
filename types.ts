export enum UserRole {
  ADMIN = 'ADMIN',
  PROVIDER = 'PROVIDER',
  CUSTOMER = 'CUSTOMER',
  JOB_SEEKER = 'JOB_SEEKER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  joinedAt?: string;
}

export enum ServiceCategory {
  DOCTOR = 'Doctor',
  APPOINTMENT_KING = 'Appointment King',
  HOTEL = 'Hotel Booking',
  RESTAURANT = 'Restaurant',
  SCHOOL = 'School',
  COACHING = 'Coaching',
  BEAUTY_PARLOUR = 'Beauty Parlour',
  GENTS_PARLOUR = 'Gents Parlour',
  PLUMBER = 'Plumber',
  ELECTRICIAN = 'Electrician',
  AC_REPAIR = 'AC Repairing',
  FRIDGE_REPAIR = 'Fridge Repairing',
  ELECTRONICS = 'Electronics Service',
  PATHOLOGY = 'Pathology',
  PHOTOGRAPHER = 'Photographer',
  COSMETIC = 'Cosmetic',
  SCHOOL_DRESS = 'School Dress Material',
  JEWELLERY = 'Jewellery Store',
  GYM = 'Gym',
  SCHOOL_MATERIAL = 'School Material',
  PRINTING = 'Printing Service',
  ICARD = 'I-Card Services',
  TOUR_TRAVELS = 'Tour and Travels',
  OTHER = 'Other',
  CUSTOM = 'Customise Category'
}

export interface CategoryItem {
  id: string;
  name: string;
  icon?: string; // URL for custom icon/image
  isDefault?: boolean;
  redirectUrl?: string; // Custom URL for this category
}

export const DOCTOR_SPECIALTIES = [
  'General Physician',
  'Dentist',
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Gynecologist',
  'Neurologist',
  'Orthopedic',
  'ENT Specialist',
  'Eye Specialist',
  'Homeopathic',
  'Ayurvedic',
  'Physiotherapist'
];

export interface ServiceProfile {
  id: string;
  providerId: string;
  businessName: string;
  category: string; // Changed from ServiceCategory to string to allow dynamic categories
  specialty?: string; // New field for Doctor Specialty
  description: string;
  address: string;
  city: string;
  locationMapUrl?: string;
  websiteUrl?: string; // New field for External Website
  phone: string;
  upiId: string;
  // Bank Details for Payment Gateway
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
  accountHolderName?: string;
  
  // New Payment Gateway Configs
  razorpayKeyId?: string;
  razorpayKeySecret?: string;
  payuMerchantId?: string;
  payuSalt?: string;
  phonePeMerchantId?: string;
  phonePeSaltKey?: string;
  phonePeSaltIndex?: string;
  
  activePaymentGateway?: 'RAZORPAY' | 'PAYU' | 'PHONEPE' | 'NONE'; // Selected Gateway

  images: string[];
  bannerImage: string;
  isApproved: boolean;
  isVerified?: boolean; // Controls Verified Provider Badge
  rating: number;
  products: Product[];
  gstRate?: number;
  shippingCharge?: number;
  consultationFee?: number; // New field for customizable consultation fee
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  discount?: number;
  quantity?: number;
  size?: string;
  height?: string;
  gstRate?: number;
  shippingCharge?: number;
}

export interface JobVacancy {
  id: string;
  providerId: string;
  serviceId: string;
  title: string;
  description: string;
  salaryRange: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  postedAt: string;
}

export interface JobSeekerProfile {
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  skills: string;
  experience: string;
  resume: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  seekerId: string;
  seekerName: string;
  seekerEmail: string;
  seekerPhone: string;
  resume: string;
  coverLetter: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface AdBanner {
  id: string;
  imageUrl: string;
  linkUrl?: string;
}

export interface SiteConfig {
  banners: string[];
  announcement: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  logo: string;
  ads: AdBanner[];
}

export interface GovernmentService {
  id: string;
  name: string;
  url: string;
  description: string;
  icon?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}