import type { IFormData, IFormErrors } from "@/types";

const GREEK_PHONE_REGEX = /^(\+30|0030)?69\d{8}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GREEK_TAX_ID_REGEX = /^\d{9}$/; // Greek AFM is 9 digits

export const validateField = (
  field: keyof IFormData,
  value: string | boolean | undefined
): string | undefined => {
  switch (field) {
    case "first_name":
      if (!value || (typeof value === "string" && value.trim().length < 2)) {
        return "minLengthName";
      }
      break;

    case "last_name":
      if (!value || (typeof value === "string" && value.trim().length < 2)) {
        return "minLengthLastname";
      }
      break;

    case "business_email":
      if (!value || typeof value !== "string") {
        return "required";
      }
      if (!EMAIL_REGEX.test(value)) {
        return "invalidEmail";
      }
      break;

    case "mobile_number":
      if (!value || typeof value !== "string" || value.trim() === "") {
        return "required";
      }
      const cleaned = value.replace(/\s/g, "");
      if (!GREEK_PHONE_REGEX.test(cleaned)) {
        return "invalidPhone";
      }
      break;

    case "position":
      if (!value || (typeof value === "string" && value.trim().length < 2)) {
        return "minLengthJob";
      }
      break;

    case "organization_name":
      if (!value || (typeof value === "string" && value.trim().length < 2)) {
        return "minLengthCompany";
      }
      break;

    case "organization_tax_id":
      if (!value || typeof value !== "string") {
        return "required";
      }
      const cleanedVat = value.replace(/\s/g, "");
      if (!GREEK_TAX_ID_REGEX.test(cleanedVat)) {
        return "invalidVat";
      }
      break;

    case "area":
      if (!value || (typeof value === "string" && value.trim().length < 2)) {
        return "required";
      }
      break;

    case "employee_count":
      if (!value || (typeof value === "string" && value.trim().length === 0)) {
        return "required";
      }
      break;

    case "terms_accepted":
      if (typeof value === "boolean" && !value) {
        return "acceptTerms";
      }
      break;

    default:
      break;
  }
};

const REQUIRED_FIELDS: (keyof IFormData)[] = [
  "first_name",
  "last_name",
  "business_email",
  "mobile_number",
  "position",
  "organization_name",
  "organization_tax_id",
  "area",
  "employee_count",
  "terms_accepted",
];

export const validateForm = (data: IFormData): IFormErrors => {
  const errors: IFormErrors = {};

  for (const field of REQUIRED_FIELDS) {
    const error = validateField(field, data[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
};

export const formatPhoneNumber = (value: string): string => {
  // Remove all non-numeric characters
  const cleaned = value.replace(/\D/g, "");

  // Handle Greek format
  if (cleaned.startsWith("30")) {
    return `+${cleaned}`;
  }
  if (cleaned.startsWith("69")) {
    return `+30${cleaned}`;
  }

  return value;
};
