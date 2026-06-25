export interface Branch {
  id: string;
  name: string;
  code: string;
  manager: string;
  phone: string;
  email: string;
  address: string;
  operatingHours: string;
  services: string[];
  status: 'Active' | 'Inactive' | 'Pending';
  payzy: 'Active' | 'Inactive';
  mintpay: 'Active' | 'Inactive';
  uber: 'Active' | 'Inactive';
  pickme: 'Active' | 'Inactive';
  notes: string;
}

export interface ParseResult {
  branches: Partial<Branch>[];
  unparsedText?: string;
}
