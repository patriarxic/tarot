"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, useLocale } from "@/lib";
import type { IFormData, IFormErrors } from "@/types";
import styles from "./TarotForm.module.scss";

interface ITarotFormProps {
  onSuccess?: () => void;
  onClose?: () => void;
  contactMessage?: string;
}

export const TarotForm = ({
  onSuccess,
  onClose,
  contactMessage,
}: ITarotFormProps) => {
  const { t, tarot } = useLocale();

  const {
    formData,
    errors,
    touched,
    status,
    setStatus,
    updateField,
    touchField,
    validateAllFields,
  } = useForm();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateField(name as keyof IFormData, value);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    touchField(e.target.name as keyof IFormData);
  };

  // Hydrate form with tracking parameters from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;

    const EXPIRATION_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
    const now = Date.now();

    const trackingParams = {
      meta_click_id: "meta_click_id",
      google_click_id: "google_click_id",
      tiktok_click_id: "tiktok_click_id",
      linkedin_click_id: "linkedin_click_id",
      twitter_click_id: "twitter_click_id",
      microsoft_click_id: "microsoft_click_id",
      utm_source: "utm_source",
      utm_medium: "utm_medium",
      utm_campaign: "utm_campaign",
      utm_id: "utm_id",
    };

    Object.entries(trackingParams).forEach(([formField, storageKey]) => {
      const item = localStorage.getItem(storageKey);
      if (item) {
        try {
          const { value, timestamp } = JSON.parse(item);
          if (now - timestamp < EXPIRATION_MS) {
            updateField(formField as keyof IFormData, value);
          } else {
            localStorage.removeItem(storageKey);
          }
        } catch {
          // If parsing fails, ignore
        }
      }
    });
  }, [updateField]);

  // Set contact_message when prop changes
  useEffect(() => {
    if (contactMessage) {
      updateField("contact_message", contactMessage);
    }
  }, [contactMessage, updateField]);

  // Detect if running inside an iframe
  const [isInIframe, setIsInIframe] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const inIframe = window.parent !== window;
      setIsInIframe(inIframe);
    }
  }, []);

  useEffect(() => {
    // Lock scroll on mount
    document.body.style.overflow = "hidden";
    // Unlock on unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!validateAllFields()) {
        return;
      }

      setStatus("submitting");

      try {
        const submissionData: IFormData = {
          ...formData,
        };

        const response = await fetch("/api/submit-form", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submissionData),
        });

        const result = await response.json();

        if (result.success) {
          if (typeof window !== "undefined") {
            const trackingData = {
              event: "tarot_submission",
              form_id: "tarot_form",
              form_location: isInIframe ? "iframe" : "standalone",
            };

            // Push to local dataLayer
            const win = window as unknown as {
              dataLayer: Record<string, unknown>[];
            };
            win.dataLayer = win.dataLayer || [];
            win.dataLayer.push(trackingData);

            // Signal parent window if in iframe
            if (isInIframe) {
              window.parent.postMessage(
                {
                  type: "TAROT_SUBMISSION",
                  ...trackingData,
                },
                "*",
              );
            }
          }
          setStatus("success");
          onSuccess?.();
        } else {
          throw new Error(result.error || "Submission failed");
        }
      } catch {
        setStatus("error");

        setTimeout(() => {
          setStatus("idle");
        }, 5000);
      }
    },
    [formData, validateAllFields, setStatus, onSuccess, isInIframe],
  );

  const showError = (field: keyof IFormErrors): boolean => {
    const touchableFields: (keyof IFormData)[] = [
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

    const isTouched = touchableFields.includes(field as keyof IFormData)
      ? touched.has(field as keyof IFormData)
      : false;

    return isTouched && !!errors[field];
  };

  // Animation variants
  const backdropVariants = {
    hidden: { opacity: 0, backdropFilter: "blur(0px)" },
    visible: {
      opacity: 1,
      backdropFilter: "blur(8px)",
      transition: { duration: 0.3 },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const errorShake = {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.4 },
  };

  const successPulse = {
    scale: [1, 1.02, 1],
    transition: { duration: 0.5 },
  };

  return (
    <AnimatePresence>
      {/* Backdrop - click to close */}
      <motion.div
        key="backdrop"
        className={styles.formBackdrop}
        onClick={onClose}
        aria-label="Close form"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      />

      {/* Form modal */}
      <div className={styles.formWrapper} key="modal" onClick={onClose}>
        <motion.div
          className={styles.formContainer}
          onClick={(e) => e.stopPropagation()}
          variants={containerVariants}
          initial="hidden"
          animate={
            status === "error"
              ? errorShake
              : status === "success"
                ? successPulse
                : "visible"
          }
        >
          <div className={styles.formHeader}>
            <div className={styles.formTitleContainer}>
              <h2 className={styles.formTitle}>{t("form.title")}</h2>
              <p className={styles.formSubtitle}>{tarot?.form?.subtitle}</p>
              <p className={styles.requiredNote}>{t("form.required")}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className={styles.closeButton}
              aria-label="Close form"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Personal Info Section */}
            <div className={styles.section}>
              <div className={styles.row}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="first_name" className={styles.label}>
                    {t("form.fields.firstName.label")}{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    id="first_name"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={tarot?.form?.fields?.firstName?.placeholder}
                    className={`${styles.input} ${
                      showError("first_name") ? styles.error : ""
                    }`}
                    disabled={status === "submitting"}
                  />
                  {showError("first_name") && (
                    <span className={styles.errorText}>
                      {t(`form.errors.${errors.first_name}`)}
                    </span>
                  )}
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="last_name" className={styles.label}>
                    {t("form.fields.lastName.label")}{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    id="last_name"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={tarot?.form?.fields?.lastName?.placeholder}
                    className={`${styles.input} ${
                      showError("last_name") ? styles.error : ""
                    }`}
                    disabled={status === "submitting"}
                  />
                  {showError("last_name") && (
                    <span className={styles.errorText}>
                      {t(`form.errors.${errors.last_name}`)}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="business_email" className={styles.label}>
                    {t("form.fields.email.label")}{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="email"
                    id="business_email"
                    name="business_email"
                    value={formData.business_email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={tarot?.form?.fields?.email?.placeholder}
                    className={`${styles.input} ${
                      showError("business_email") ? styles.error : ""
                    }`}
                    disabled={status === "submitting"}
                  />
                  {showError("business_email") && (
                    <span className={styles.errorText}>
                      {t(`form.errors.${errors.business_email}`)}
                    </span>
                  )}
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="mobile_number" className={styles.label}>
                    {t("form.fields.phone.label")}{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="tel"
                    id="mobile_number"
                    name="mobile_number"
                    value={formData.mobile_number}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={tarot?.form?.fields?.phone?.placeholder}
                    className={`${styles.input} ${
                      showError("mobile_number") ? styles.error : ""
                    }`}
                    disabled={status === "submitting"}
                  />
                  {showError("mobile_number") && (
                    <span className={styles.errorText}>
                      {t(`form.errors.${errors.mobile_number}`)}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="position" className={styles.label}>
                  {t("form.fields.jobPosition.label")}{" "}
                  <span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={tarot?.form?.fields?.jobPosition?.placeholder}
                  className={`${styles.input} ${
                    showError("position") ? styles.error : ""
                  }`}
                  disabled={status === "submitting"}
                />
                {showError("position") && (
                  <span className={styles.errorText}>
                    {t(`form.errors.${errors.position}`)}
                  </span>
                )}
              </div>
            </div>

            {/* Company Info Section */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                {t("form.headers.company")}
              </h3>

              <div className={styles.row}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="organization_name" className={styles.label}>
                    {t("form.fields.company.label")}{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    id="organization_name"
                    name="organization_name"
                    value={formData.organization_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={tarot?.form?.fields?.company?.placeholder}
                    className={`${styles.input} ${
                      showError("organization_name") ? styles.error : ""
                    }`}
                    disabled={status === "submitting"}
                  />
                  {showError("organization_name") && (
                    <span className={styles.errorText}>
                      {t(`form.errors.${errors.organization_name}`)}
                    </span>
                  )}
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="organization_tax_id" className={styles.label}>
                    {t("form.fields.companyVat.label")}{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    id="organization_tax_id"
                    name="organization_tax_id"
                    value={formData.organization_tax_id}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={tarot?.form?.fields?.companyVat?.placeholder}
                    className={`${styles.input} ${
                      showError("organization_tax_id") ? styles.error : ""
                    }`}
                    disabled={status === "submitting"}
                  />
                  {showError("organization_tax_id") && (
                    <span className={styles.errorText}>
                      {t(`form.errors.${errors.organization_tax_id}`)}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="area" className={styles.label}>
                    {t("form.fields.area.label")}{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={tarot?.form?.fields?.area?.placeholder}
                    className={`${styles.input} ${
                      showError("area") ? styles.error : ""
                    }`}
                    disabled={status === "submitting"}
                  />
                  {showError("area") && (
                    <span className={styles.errorText}>
                      {t(`form.errors.${errors.area}`)}
                    </span>
                  )}
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="employee_count" className={styles.label}>
                    {t("form.fields.employeeCount.label")}{" "}
                    <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    id="employee_count"
                    name="employee_count"
                    value={formData.employee_count}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={
                      tarot?.form?.fields?.employeeCount?.placeholder
                    }
                    className={`${styles.input} ${
                      showError("employee_count") ? styles.error : ""
                    }`}
                    disabled={status === "submitting"}
                  />
                  {showError("employee_count") && (
                    <span className={styles.errorText}>
                      {t(`form.errors.${errors.employee_count}`)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Marketing Consent */}
            <div className={styles.checkboxGroup}>
              <div className={styles.checkboxField}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={formData.marketing_consent}
                    onChange={(e) =>
                      updateField("marketing_consent", e.target.checked)
                    }
                    className={styles.checkbox}
                    disabled={status === "submitting"}
                  />
                  <span className={styles.checkboxText}>
                    {t("form.fields.marketingConsent")}
                  </span>
                </label>
              </div>

              {/* Terms Checkbox */}
              <div className={styles.checkboxField}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={formData.terms_accepted}
                    onChange={(e) =>
                      updateField("terms_accepted", e.target.checked)
                    }
                    onBlur={() => touchField("terms_accepted")}
                    className={styles.checkbox}
                    disabled={status === "submitting"}
                  />

                  <span className={styles.checkboxText}>
                    {t("form.fields.termsAccepted")}{" "}
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className={styles.link}
                    >
                      {t("form.fields.termsLink")}
                    </a>{" "}
                    &{" "}
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className={styles.link}
                    >
                      {t("form.fields.privacyLink")}
                    </a>
                  </span>
                </label>
                {showError("terms_accepted") && (
                  <span className={styles.errorText}>
                    {t(`form.errors.${errors.terms_accepted}`)}
                  </span>
                )}
              </div>
            </div>

            {/* Status Messages */}
            <AnimatePresence mode="wait">
              {status === "error" && (
                <motion.div
                  className={styles.errorMessage}
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  {t("form.errors.submit")}
                </motion.div>
              )}

              {status === "success" && (
                <motion.div
                  className={styles.successMessage}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    type: "spring" as const,
                    stiffness: 500,
                    damping: 30,
                  }}
                >
                  {t("form.errors.success")}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "submitting"}
              className={`${styles.submitButton} ${
                status === "submitting" ? styles.submitting : ""
              }`}
            >
              {status === "submitting" ? (
                <>
                  <span className={styles.spinner} />
                  {t("form.buttons.submitting")}
                </>
              ) : (
                <>{t("form.buttons.submit")}</>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TarotForm;
