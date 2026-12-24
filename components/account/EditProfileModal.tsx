"use client";

import {
  type FormEvent,
  useState,
} from "react";

import { AlertCircle } from "lucide-react";

import Modal from "@/components/common/Modal";

import Input from "@/components/common/Input";

import Button from "@/components/common/Button";

import { useProfile } from "@/hooks/useProfile";

interface EditProfileModalProps {
  isOpen: boolean;

  onClose: () => void;
}

interface ProfileForm {
  name: string;
  email: string;
  phone: string;
}

type ProfileErrors = Partial<
  Record<keyof ProfileForm, string>
>;

export default function EditProfileModal({
  isOpen,
  onClose,
}: EditProfileModalProps) {
  const {
    user,
    saveProfile,
    saving,
    error,
  } = useProfile();

  // Initialize with existing customer data

  const [formData, setFormData] =
    useState<ProfileForm>({
      name: user?.name ?? "",

      email: user?.email ?? "",

      phone: user?.phone ?? "",
    });

  const [errors, setErrors] =
    useState<ProfileErrors>({});

  // Handle input changes

  const handleChange = (
    field: keyof ProfileForm,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));
  };

  // Validate profile form

  const validateForm = () => {
    const newErrors: ProfileErrors = {};

    const emailRegex =
      /^[a-z0-9._+-]+@example\.com$/i;

    const phoneRegex =
      /^[6-9]\d{9}$/;

    // Full name validation

    if (!formData.name.trim()) {
      newErrors.name =
        "Full name is required";
    } else if (
      formData.name.trim().length < 3
    ) {
      newErrors.name =
        "Enter at least 3 characters";
    } else if (
      formData.name.trim().length > 100
    ) {
      newErrors.name =
        "Name cannot exceed 100 characters";
    }

    // Email validation

    if (!formData.email.trim()) {
      newErrors.email =
        "Email address is required";
    } else if (
      !emailRegex.test(formData.email.trim())
    ) {
      newErrors.email =
        "Use a demo email such as ashok@example.com";
    }

    // Phone number validation

    if (!formData.phone.trim()) {
      newErrors.phone =
        "Phone number is required";
    } else if (
      !phoneRegex.test(formData.phone)
    ) {
      newErrors.phone =
        "Enter a valid 10-digit mobile number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Update profile in Supabase

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (saving) return;

    if (!validateForm()) return;

    const success = await saveProfile({
      full_name: formData.name.trim(),

      email: formData.email
        .trim()
        .toLowerCase(),

      phone: formData.phone.trim(),
    });

    if (success) {
      onClose();
    }
  };

  const handleClose = () => {
    if (!saving) {
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      title="Edit profile"
      onClose={handleClose}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        {/* Full Name */}

        <Input
          id="profile-name"
          name="name"
          label="Full name"
          type="text"
          autoComplete="off"
          maxLength={100}
          disabled={saving}
          value={formData.name}
          error={errors.name}
          onChange={(event) =>
            handleChange(
              "name",
              event.target.value
            )
          }
        />

        {/* Email Address */}

        <Input
          id="profile-email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="off"
          disabled={saving}
          value={formData.email}
          error={errors.email}
          onChange={(event) =>
            handleChange(
              "email",
              event.target.value
            )
          }
        />

        {/* Phone Number */}

        <Input
          id="profile-phone"
          name="phone"
          label="Phone number"
          type="tel"
          inputMode="numeric"
          autoComplete="off"
          maxLength={10}
          disabled={saving}
          value={formData.phone}
          error={errors.phone}
          onChange={(event) =>
            handleChange(
              "phone",
              event.target.value.replace(
                /\D/g,
                ""
              )
            )
          }
        />

        {/* Demo Information */}

        <p className="text-sm text-text-secondary">
          Shared demo profile. Use fictional
          information only.
        </p>

        {/* Database Error */}

        {error && (
          <div
            role="alert"
            className="
              flex items-center
              gap-3
              rounded-xl
              border border-red-200
              bg-red-50
              p-4
              text-sm text-red-600
            "
          >
            <AlertCircle
              size={21}
              className="shrink-0"
            />

            <span>{error}</span>
          </div>
        )}

        {/* Action Buttons */}

        <div className="grid grid-cols-2 gap-4 pt-2 max-sm:gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={saving}
            fullWidth
            className="max-sm:rounded-lg max-sm:px-3 max-sm:py-2 max-sm:text-[13px]"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            loading={saving}
            disabled={saving}
            fullWidth
            className="max-sm:rounded-lg max-sm:px-3 max-sm:py-2 max-sm:text-[13px] max-sm:shadow-sm max-sm:shadow-primary/30 max-sm:[&>span]:h-3.5 max-sm:[&>span]:w-3.5"
          >
            {saving
              ? "Saving..."
              : "Save changes"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}