"use client";

import {
  type FormEvent,
  useState,
} from "react";

import Input from "@/components/common/Input";

import type {
  ShippingAddress,
} from "@/store/slices/orderSlice";

import { useAppSelector } from "@/store/hooks";

interface CheckoutFormProps {
  onPlaceOrder: (
    shippingAddress: ShippingAddress
  ) => void;
}

type CheckoutErrors = Partial<
  Record<keyof ShippingAddress, string>
>;

export default function CheckoutForm({
  onPlaceOrder,
}: CheckoutFormProps) {
  const user = useAppSelector(
    (state) => state.auth.user
  );

  // Retrieve saved addresses

  const addresses = user?.addresses ?? [];

  // Retrieve default shipping address

  const defaultAddress =
    addresses.find(
      (item) => item.isDefault
    ) ?? addresses[0];

  const [
    selectedAddressId,
    setSelectedAddressId,
  ] = useState(defaultAddress?.id ?? "");

  // Initialize checkout form

  const [formData, setFormData] =
    useState<ShippingAddress>({
      fullName: user?.name ?? "",

      email: user?.email ?? "",

      phone: user?.phone ?? "",

      address: defaultAddress?.address ?? "",

      city: defaultAddress?.city ?? "",

      pinCode: defaultAddress?.pinCode ?? "",
    });

  const [errors, setErrors] =
    useState<CheckoutErrors>({});

  // Handle changes to individual fields

  const handleChange = (
    field: keyof ShippingAddress,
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

    if (
      field === "address" ||
      field === "city" ||
      field === "pinCode"
    ) {
      setSelectedAddressId("");
    }
  };

  // Select a saved address

  const handleAddressSelection = (
    addressId: string
  ) => {
    setSelectedAddressId(addressId);

    const selectedAddress = addresses.find(
      (item) => item.id === addressId
    );

    setFormData((previous) => ({
      ...previous,

      address: selectedAddress?.address ?? "",

      city: selectedAddress?.city ?? "",

      pinCode: selectedAddress?.pinCode ?? "",
    }));

    setErrors((previous) => ({
      ...previous,

      address: undefined,

      city: undefined,

      pinCode: undefined,
    }));
  };

  // Validate checkout form

  const validateForm = () => {
    const newErrors: CheckoutErrors = {};

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phoneRegex =
      /^[6-9]\d{9}$/;

    const pinCodeRegex =
      /^[1-9]\d{5}$/;

    const normalizedPhone = formData.phone
      .replace(/[\s-]/g, "")
      .replace(/^\+91/, "");

    if (!formData.fullName.trim()) {
      newErrors.fullName =
        "Full name is required";
    } else if (
      formData.fullName.trim().length < 3
    ) {
      newErrors.fullName =
        "Enter at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email =
        "Email address is required";
    } else if (
      !emailRegex.test(formData.email.trim())
    ) {
      newErrors.email =
        "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone =
        "Phone number is required";
    } else if (
      !phoneRegex.test(normalizedPhone)
    ) {
      newErrors.phone =
        "Enter a valid 10-digit Indian mobile number";
    }

    if (!formData.address.trim()) {
      newErrors.address =
        "Shipping address is required";
    } else if (
      formData.address.trim().length < 5
    ) {
      newErrors.address =
        "Enter your complete shipping address";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    } else if (
      formData.city.trim().length < 2
    ) {
      newErrors.city =
        "Enter a valid city";
    }

    if (!formData.pinCode.trim()) {
      newErrors.pinCode =
        "PIN code is required";
    } else if (
      !pinCodeRegex.test(formData.pinCode)
    ) {
      newErrors.pinCode =
        "Enter a valid 6-digit PIN code";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit checkout form

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) return;

    const shippingAddress: ShippingAddress = {
      fullName: formData.fullName.trim(),

      email: formData.email
        .trim()
        .toLowerCase(),

      phone: formData.phone
        .replace(/[\s-]/g, "")
        .replace(/^\+91/, ""),

      address: formData.address.trim(),

      city: formData.city.trim(),

      pinCode: formData.pinCode.trim(),
    };

    onPlaceOrder(shippingAddress);
  };

  return (
    <form
      id="checkout-form"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6"
    >
      {/* Full Name */}

      <Input
        id="fullName"
        name="fullName"
        label="Full name"
        type="text"
        autoComplete="name"
        value={formData.fullName}
        error={errors.fullName}
        onChange={(event) =>
          handleChange(
            "fullName",
            event.target.value
          )
        }
      />

      {/* Email Address */}

      <Input
        id="email"
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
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
        id="phone"
        name="phone"
        label="Phone number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={formData.phone}
        error={errors.phone}
        onChange={(event) =>
          handleChange(
            "phone",
            event.target.value
          )
        }
      />

      {/* Saved Address Selection */}

      {addresses.length > 0 && (
        <div>
          <label
            htmlFor="saved-address"
            className="
              mb-3 block
              text-base font-semibold
              md:text-lg
            "
          >
            Saved addresses
          </label>

          <select
            id="saved-address"
            value={selectedAddressId}
            onChange={(event) =>
              handleAddressSelection(
                event.target.value
              )
            }
            className="
              w-full
              cursor-pointer
              rounded-xl
              border border-border
              bg-transparent
              px-4 py-4
              text-base
              outline-none
              transition-all
              focus:border-primary
              focus:ring-2
              focus:ring-primary/10
            "
          >
            <option value="">
              Enter a different address
            </option>

            {addresses.map((item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {item.label} — {item.city}
                {item.isDefault
                  ? " (Default)"
                  : ""}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Shipping Address */}

      <Input
        id="address"
        name="address"
        label="Shipping address"
        autoComplete="street-address"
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Input
          id="city"
          name="city"
          label="City"
          autoComplete="address-level2"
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
          id="pinCode"
          name="pinCode"
          label="PIN code"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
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
    </form>
  );
}