"use client";

import {
  type FormEvent,
  useState,
} from "react";

import { AlertCircle } from "lucide-react";

import Modal from "@/components/common/Modal";

import Input from "@/components/common/Input";

import Button from "@/components/common/Button";

import { useAddresses } from "@/hooks/useAddresses";

import type {
  Address,
} from "@/store/slices/authSlice";

import type {
  AddressInput,
} from "@/services/address.service";

interface AddressModalProps {
  isOpen: boolean;

  onClose: () => void;

  address?: Address;

  isFirstAddress?: boolean;
}

type AddressErrors = Partial<
  Record<
    "label" | "address" | "city" | "pinCode",
    string
  >
>;

export default function AddressModal({
  isOpen,
  onClose,
  address,
  isFirstAddress = false,
}: AddressModalProps) {
  const {
    addAddress,
    editAddress,
    saving,
    error,
  } = useAddresses();

  const isEditing = Boolean(address);

  const [formData, setFormData] =
    useState<AddressInput>({
      label: address?.label ?? "Home",

      address: address?.address ?? "",

      city: address?.city ?? "",

      pinCode: address?.pinCode ?? "",

      isDefault:
        address?.isDefault ?? isFirstAddress,
    });

  const [errors, setErrors] =
    useState<AddressErrors>({});

  const handleChange = (
    field: keyof AddressErrors,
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

  // Validate address

  const validateForm = () => {
    const newErrors: AddressErrors = {};

    if (!formData.label.trim()) {
      newErrors.label =
        "Address label is required";
    }

    if (formData.address.trim().length < 5) {
      newErrors.address =
        "Enter a complete shipping address";
    }

    if (formData.city.trim().length < 2) {
      newErrors.city =
        "Enter a valid city";
    }

    if (!/^[1-9]\d{5}$/.test(formData.pinCode)) {
      newErrors.pinCode =
        "Enter a valid 6-digit PIN code";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Save address in Supabase

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (saving) return;

    if (!validateForm()) return;

    const addressData: AddressInput = {
      label: formData.label.trim(),

      address: formData.address.trim(),

      city: formData.city.trim(),

      pinCode: formData.pinCode.trim(),

      isDefault:
        formData.isDefault || isFirstAddress,
    };

    const success = address
      ? await editAddress(
          address.id,
          addressData
        )
      : await addAddress(addressData);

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
      title={
        isEditing
          ? "Edit address"
          : "Add address"
      }
      onClose={handleClose}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        {/* Address Label */}

        <Input
          id="address-label"
          label="Address label"
          placeholder="Home or Office"
          maxLength={50}
          disabled={saving}
          value={formData.label}
          error={errors.label}
          onChange={(event) =>
            handleChange(
              "label",
              event.target.value
            )
          }
        />

        {/* Shipping Address */}

        <Input
          id="shipping-address"
          label="Shipping address"
          placeholder="House number, street and locality"
          autoComplete="off"
          maxLength={300}
          disabled={saving}
          value={formData.address}
          error={errors.address}
          onChange={(event) =>
            handleChange(
              "address",
              event.target.value
            )
          }
        />

        {/* City and PIN Code */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input
            id="address-city"
            label="City"
            autoComplete="off"
            maxLength={100}
            disabled={saving}
            value={formData.city}
            error={errors.city}
            onChange={(event) =>
              handleChange(
                "city",
                event.target.value
              )
            }
          />

          <Input
            id="address-pin"
            label="PIN code"
            inputMode="numeric"
            maxLength={6}
            autoComplete="off"
            disabled={saving}
            value={formData.pinCode}
            error={errors.pinCode}
            onChange={(event) =>
              handleChange(
                "pinCode",
                event.target.value.replace(
                  /\D/g,
                  ""
                )
              )
            }
          />
        </div>

        {/* Default Address */}

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={formData.isDefault}
            disabled={
              saving ||
              isFirstAddress ||
              Boolean(address?.isDefault)
            }
            onChange={(event) =>
              setFormData((previous) => ({
                ...previous,

                isDefault: event.target.checked,
              }))
            }
            className="h-5 w-5 accent-primary"
          />

          <span>Set as default address</span>
        </label>

        <p className="text-sm text-text-secondary">
          Shared demo address. Use fictional
          information only.
        </p>

        {/* Error Message */}

        {error && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-600"
          >
            <AlertCircle
              size={21}
              className="shrink-0"
            />

            <span>{error}</span>
          </div>
        )}

        {/* Action Buttons */}

        <div className="grid grid-cols-2 gap-4 pt-4 max-sm:gap-3">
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
              : isEditing
                ? "Save changes"
                : "Add address"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}