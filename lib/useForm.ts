"use client";

import { useState, useCallback } from "react";
import type { IFormData, IFormErrors, SubmissionStatus } from "@/types";
import { validateField, validateForm } from "@/lib/validation";

const initialFormData: IFormData = {
  first_name: "",
  last_name: "",
  business_email: "",
  mobile_number: "",
  position: "",
  organization_name: "",
  organization_tax_id: "",
  area: "",
  employee_count: "",
  marketing_consent: false,
  terms_accepted: false,
  meta_click_id: "",
  google_click_id: "",
  tiktok_click_id: "",
  linkedin_click_id: "",
  twitter_click_id: "",
  microsoft_click_id: "",
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_id: "",
};

export const useForm = () => {
  const [formData, setFormData] = useState<IFormData>(initialFormData);
  const [errors, setErrors] = useState<IFormErrors>({});
  const [touched, setTouched] = useState<Set<keyof IFormData>>(new Set());
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  const updateField = useCallback(
    (field: keyof IFormData, value: string | boolean) => {
      setFormData((prev) => ({ ...prev, [field]: value }));

      // Clear error when user starts typing (only for validatable fields)
      const validatableFields: (keyof IFormErrors)[] = [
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

      if (
        validatableFields.includes(field as keyof IFormErrors) &&
        errors[field as keyof IFormErrors]
      ) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field as keyof IFormErrors];
          return newErrors;
        });
      }
    },
    [errors],
  );

  const touchField = useCallback(
    (field: keyof IFormData) => {
      setTouched((prev) => new Set(prev).add(field));

      // Only validate fields that have validation rules
      const validatableFields: (keyof IFormData)[] = [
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

      if (validatableFields.includes(field)) {
        const value = formData[field];
        if (value !== undefined) {
          const error = validateField(field, value);
          if (error) {
            setErrors((prev) => ({ ...prev, [field]: error }));
          }
        }
      }
    },
    [formData],
  );

  const validateAllFields = useCallback((): boolean => {
    const newErrors = validateForm(formData);
    setErrors(newErrors);

    // Mark all validatable fields as touched
    const validatableFields: (keyof IFormData)[] = [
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
    setTouched(new Set(validatableFields));

    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const reset = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setTouched(new Set());
    setStatus("idle");
  }, []);

  return {
    formData,
    errors,
    touched,
    status,
    setStatus,
    updateField,
    touchField,
    validateAllFields,
    reset,
  };
};
