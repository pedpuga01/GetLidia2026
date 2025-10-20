export type Academy = {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  contactInfo: {
    email: string;
    phone: string;
    address: string;
  };
  settings: Record<string, any>;
  status: 'active' | 'inactive' | 'suspended';
  pricingPlanId?: string;
  contractStartDate: string;
  contractEndDate?: string;
  createdAt: string;
  updatedAt: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  description?: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AcademyUser = {
  id: string;
  userId: string;
  academyId: string;
  role: 'superadmin' | 'admin' | 'teacher';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};