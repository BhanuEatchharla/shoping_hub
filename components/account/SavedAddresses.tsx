"use client";

import { useState } from "react";

import {
  House,
  Plus,
  Trash2,
  MapPin,
  Building2,
} from "lucide-react";

import { useAddresses } from "@/hooks/useAddresses";

import type {
  Address,
} from "@/store/slices/authSlice";

import AddressModal from "@/components/account/AddressModal";

import Modal from "@/components/common/Modal";

import Button from "@/components/common/Button";

export default function SavedAddresses() {
  const {
    addresses,
    removeAddress,
    makeDefaultAddress,
    saving,
    error,
    clearError,
  } = useAddresses();

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [selectedAddress, setSelectedAddress] =
    useState<Address | undefined>(undefined);

  const [addressToDelete, setAddressToDelete] =
    useState<Address | null>(null);

  // Open add address modal

  const handleAddAddress = () => {
    clearError();

    setSelectedAddress(undefined);

    setIsModalOpen(true);
  };

  // Open edit modal

  const handleEditAddress = (
    address: Address
  ) => {
    clearError();

    setSelectedAddress(address);

    setIsModalOpen(true);
  };

  // Close address modal

  const handleCloseModal = () => {
    setIsModalOpen(false);

    setSelectedAddress(undefined);
  };

  // Delete address from Supabase

  const handleDeleteAddress = async () => {
    if (!addressToDelete || saving) return;

    const success = await removeAddress(
      addressToDelete.id
    );

    if (success) {
      setAddressToDelete(null);
    }
  };

  // Update default address

  const handleDefaultAddress = async (
    addressId: string
  ) => {
    await makeDefaultAddress(addressId);
  };

  return (
    <>
      <section
        className="
          rounded-2xl
          border border-neutral-400
          bg-background
          p-5 md:p-7 xl:p-8
        "
      >
        {/* Header */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-300 pb-5">
          <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl xl:text-4xl">
            Saved addresses
          </h2>

          <button
            type="button"
            onClick={handleAddAddress}
            disabled={saving}
            className="
              flex items-center gap-2
              text-base font-semibold
              text-primary
              transition-opacity
              hover:opacity-70
              md:text-lg
            "
          >
            <Plus size={25} />

            Add address
          </button>
        </div>

        {/* Error State */}

        {error && !addressToDelete && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        {/* Empty State */}

        {addresses.length === 0 ? (
          <div className="flex flex-col items-center py-10 text-center">
            <MapPin
              size={48}
              strokeWidth={1.4}
              className="mb-4 text-primary"
            />

            <h3 className="font-heading text-2xl font-bold">
              No saved addresses
            </h3>

            <p className="mt-2 text-text-secondary">
              Add your shipping address for
              faster checkout.
            </p>
          </div>
        ) : (
          // Address List

          <div className="divide-y divide-neutral-200">
            {addresses.map((address) => {
              const AddressIcon =
                address.label.toLowerCase() ===
                "office"
                  ? Building2
                  : House;

              return (
                <div
                  key={address.id}
                  className="
                    flex flex-col
                    gap-5 py-6
                    last:pb-0
                    xl:flex-row
                    xl:items-start
                    xl:justify-between
                  "
                >
                  {/* Address Information */}

                  <div className="flex min-w-0 items-start gap-4">
                    <AddressIcon
                      size={33}
                      strokeWidth={1.5}
                      className="mt-1 shrink-0"
                    />

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="break-words font-heading text-2xl font-bold">
                          {address.label}
                        </h3>

                        {address.isDefault && (
                          <span className="rounded-full bg-secondary px-4 py-1 text-sm font-medium text-primary">
                            Default
                          </span>
                        )}
                      </div>

                      <p className="mt-3 break-words text-base leading-relaxed md:text-lg">
                        {address.address}
                      </p>

                      <p className="break-words text-base leading-relaxed md:text-lg">
                        {address.city},{" "}
                        {address.pinCode}, India
                      </p>

                      {/* Default Address */}

                      {!address.isDefault && (
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() =>
                            handleDefaultAddress(
                              address.id
                            )
                          }
                          className="
                            mt-4 text-sm
                            font-semibold
                            text-primary
                            underline
                            underline-offset-4
                            disabled:opacity-50
                          "
                        >
                          Set as default
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Edit and Delete */}

                  <div className="flex shrink-0 items-center gap-5">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        handleEditAddress(
                          address
                        )
                      }
                      className="
                        text-base font-medium
                        text-primary
                        underline
                        underline-offset-4
                        transition-opacity
                        hover:opacity-70
                      "
                    >
                      Edit address
                    </button>

                    <button
                      type="button"
                      disabled={saving}
                      aria-label={`Delete ${address.label} address`}
                      onClick={() => {
                        clearError();

                        setAddressToDelete(
                          address
                        );
                      }}
                      className="
                        rounded-lg p-2
                        text-red-600
                        transition-colors
                        hover:bg-red-50
                      "
                    >
                      <Trash2
                        size={21}
                        strokeWidth={1.7}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Add and Edit Modal */}

      {isModalOpen && (
        <AddressModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          address={selectedAddress}
          isFirstAddress={
            addresses.length === 0
          }
        />
      )}

      {/* Delete Confirmation */}

      {addressToDelete && (
        <Modal
          isOpen={true}
          title="Delete address"
          onClose={() => {
            if (!saving) {
              setAddressToDelete(null);

              clearError();
            }
          }}
        >
          <p className="text-lg leading-relaxed text-text-secondary">
            Are you sure you want to delete your{" "}
            <strong>
              {addressToDelete.label}
            </strong>{" "}
            address?
          </p>

          {error && (
            <p
              role="alert"
              className="mt-4 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          <div className="mt-7 grid grid-cols-2 gap-4">
            <Button
              type="button"
              variant="outline"
              disabled={saving}
              onClick={() => {
                setAddressToDelete(null);

                clearError();
              }}
              fullWidth
            >
              Cancel
            </Button>

            <button
              type="button"
              disabled={saving}
              onClick={handleDeleteAddress}
              className="
                rounded-xl
                bg-red-600
                px-5 py-4
                font-semibold
                text-white
                transition-colors
                hover:bg-red-700
                disabled:opacity-50
              "
            >
              {saving
                ? "Deleting..."
                : "Delete"}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}