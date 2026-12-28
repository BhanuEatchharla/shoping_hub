import AccountSidebar from "@/components/account/AccountSidebar";

import PersonalInformation from "@/components/account/PersonalInformation";

import SavedAddresses from "@/components/account/SavedAddresses";

import SecuritySettings from "@/components/account/SecuritySettings";

export default function MyAccountPage() {
  return (
    <div
      className="
        mx-auto
        flex min-h-[80vh]
        w-full
        max-w-[1600px]
        flex-col
        lg:flex-row
      "
    >
      {/* Account Sidebar */}

      <AccountSidebar />

      {/* Account Content */}

      <section
        className="
          animate-fade-up
          min-w-0
          flex-1
          px-5 py-8
          md:px-8
          lg:px-10 lg:py-10
        "
      >
        {/* Page Heading */}

        <h1
          className="
            mb-9
            font-heading
            text-4xl
            font-bold
            tracking-tight
            text-foreground
            md:text-5xl
            xl:text-6xl
          "
        >
          My Account
        </h1>

        {/* Account Sections */}

        <div className="space-y-7">

          {/* Personal Information */}

          <PersonalInformation />

          {/* Saved Addresses */}

          <SavedAddresses />

          {/* Security */}

          <SecuritySettings />
        </div>
      </section>
    </div>
  );
}