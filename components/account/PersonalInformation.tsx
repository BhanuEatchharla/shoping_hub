"use client";

import { useState } from "react";

import { Pencil } from "lucide-react";

import { useAppSelector } from "@/store/hooks";

import EditProfileModal from "@/components/account/EditProfileModal";

export default function PersonalInformation() {
  const user = useAppSelector(
    (state) => state.auth.user
  );

  const [isEditOpen, setIsEditOpen] =
    useState(false);

  return (
    <>
      <section
        className="
          rounded-2xl
          border border-neutral-400
          bg-background
          p-5
          md:p-7
          xl:p-8
        "
      >
        {/* Section Header */}

        <div
          className="
            flex flex-wrap
            items-center
            justify-between
            gap-4
            border-b
            border-neutral-300
            pb-5
          "
        >
          <h2
            className="
              font-heading
              text-2xl
              font-bold
              tracking-tight
              text-foreground
              md:text-3xl
              xl:text-4xl
            "
          >
            Personal information
          </h2>

          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="
              flex items-center
              gap-2
              text-base
              font-semibold
              text-primary
              transition-opacity
              hover:opacity-70
              md:text-lg
            "
          >
            <Pencil
              size={22}
              strokeWidth={1.8}
            />

            Edit profile
          </button>
        </div>

        {/* Profile Fields */}

        <div
          className="
            mt-6
            grid grid-cols-1
            gap-7
            md:grid-cols-2
          "
        >
          {/* Full Name */}

          <div>
            <p className="text-base text-text-secondary md:text-lg">
              Full name
            </p>

            <p className="mt-1 break-words font-heading text-xl font-bold md:text-2xl">
              {user?.name || "Not provided"}
            </p>
          </div>

          {/* Email Address */}

          <div className="min-w-0">
            <p className="text-base text-text-secondary md:text-lg">
              Email address
            </p>

            <p className="mt-1 break-all font-heading text-xl font-bold md:text-2xl">
              {user?.email || "Not provided"}
            </p>
          </div>

          {/* Phone Number */}

          <div>
            <p className="text-base text-text-secondary md:text-lg">
              Phone number
            </p>

            <p className="mt-1 font-heading text-xl font-bold md:text-2xl">
              {user?.phone
                ? `+91 ${user.phone.slice(0, 5)} ${user.phone.slice(5)}`
                : "Not provided"}
            </p>
          </div>
        </div>
      </section>

      {/* Edit Profile Modal */}

      {isEditOpen && (
        <EditProfileModal
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
        />
      )}
    </>
  );
}