export interface IFormData {
  first_name: string;
  last_name: string;
  business_email: string;
  mobile_number: string;
  position: string;
  organization_name: string;
  organization_tax_id: string;
  area: string;
  employee_count: string;
  marketing_consent: boolean;
  terms_accepted: boolean;
  meta_click_id?: string;
  google_click_id?: string;
  tiktok_click_id?: string;
  linkedin_click_id?: string;
  twitter_click_id?: string;
  microsoft_click_id?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_id?: string;
  contact_message?: string;
}

export interface IFormErrors {
  first_name?: string;
  last_name?: string;
  business_email?: string;
  mobile_number?: string;
  position?: string;
  organization_name?: string;
  organization_tax_id?: string;
  area?: string;
  employee_count?: string;
  marketing_consent?: string;
  terms_accepted?: string;
  // Tracking
  meta_click_id?: string;
  google_click_id?: string;
  tiktok_click_id?: string;
  linkedin_click_id?: string;
  twitter_click_id?: string;
  microsoft_click_id?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_id?: string;
  contact_message?: string;
  general?: string;
}

export interface ISubmissionResponse {
  success: boolean;
  error?: string;
}

export type SubmissionStatus = "idle" | "submitting" | "success" | "error";
