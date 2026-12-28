"use client";

import { FormEvent, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

import { useAppDispatch } from "@/store/hooks";

import { login } from "@/store/slices/authSlice";

interface SignupForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface SignupErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const initialForm: SignupForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function SignupPage() {
  const router = useRouter();

  const dispatch = useAppDispatch();

  const [formData, setFormData] =
    useState<SignupForm>(initialForm);

  const [errors, setErrors] =
    useState<SignupErrors>({});

  // Handle input changes

  const handleChange = (
    field: keyof SignupForm,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,

      ...(field === "password"
        ? { confirmPassword: undefined }
        : {}),
    }));
  };

  // Form validation

  const validateForm = () => {
    const newErrors: SignupErrors = {};

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Full name validation

    if (!formData.fullName.trim()) {
      newErrors.fullName =
        "Full name is required";
    } else if (
      formData.fullName.trim().length < 3
    ) {
      newErrors.fullName =
        "Full name must contain at least 3 characters";
    }

    // Email validation

    if (!formData.email.trim()) {
      newErrors.email =
        "Email address is required";
    } else if (
      !emailRegex.test(formData.email.trim())
    ) {
      newErrors.email =
        "Please enter a valid email address";
    }

    // Password validation

    if (!formData.password) {
      newErrors.password =
        "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters";
    }

    // Confirm password validation

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      formData.password !==
      formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Create demo account

  const handleSignup = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const user = {
      name: formData.fullName.trim(),

      email: formData.email
        .trim()
        .toLowerCase(),

      phone: "",
    };

    // Save profile and sign in through Redux

    dispatch(
      login({
        user,
        rememberMe: false,
      })
    );

    // Redirect to Home page

    router.replace("/");
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-[46%_54%]">

      {/* Left Side Image */}

      <div className="relative hidden min-h-screen overflow-hidden lg:block">
        <Image
          src="/images/signup.webp"
          alt="Premium leather tote and green bottle"
          fill
          priority
          sizes="46vw"
          className="animate-fade-in object-cover object-center"
        />
      </div>

      {/* Mobile Image */}

      <div className="relative h-52 w-full sm:h-64 lg:hidden">
        <Image
          src="/images/signup.webp"
          alt="Premium leather tote"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Right Side Form */}

      <div className="flex items-center justify-center px-6 py-8 sm:px-12 lg:px-16 xl:px-20">
        <div className="animate-fade-up w-full max-w-[620px]">

          {/* Shopify Logo */}

          <div className="mb-5 flex justify-center">
            <Image
              src="/images/brand.webp"
              alt="Shopify"
              width={280}
              height={96}
              priority
              className="h-auto w-44 mix-blend-multiply md:w-60"
            />
          </div>

          {/* Page Heading */}

          <h1 className="mb-8 text-center font-heading text-4xl font-semibold tracking-tight text-black sm:text-5xl xl:text-6xl">
            Create your account
          </h1>

          {/* Signup Form */}

          <form
            onSubmit={handleSignup}
            noValidate
            className="space-y-5"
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

            {/* Password */}

            <Input
              id="password"
              name="password"
              label="Password"
              type="password"
              autoComplete="new-password"
              value={formData.password}
              error={errors.password}
              onChange={(event) =>
                handleChange(
                  "password",
                  event.target.value
                )
              }
            />

            {/* Confirm Password */}

            <Input
              id="confirmPassword"
              name="confirmPassword"
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              value={formData.confirmPassword}
              error={errors.confirmPassword}
              onChange={(event) =>
                handleChange(
                  "confirmPassword",
                  event.target.value
                )
              }
            />

            {/* Create Account Button */}

            <div className="pt-4">
              <Button
                type="submit"
                fullWidth
                className="py-4 text-xl font-semibold md:text-2xl"
              >
                Create account
              </Button>
            </div>
          </form>

          {/* Login Navigation */}

          <div className="mt-7 text-center">
            <p className="text-base text-foreground md:text-xl">
              Already have an account?{" "}

              <Link
                href="/login"
                className="font-semibold text-primary transition-all duration-300 hover:underline hover:underline-offset-4"
              >
                Log in.
              </Link>
            </p>
          </div>

          {/* Demo Information */}

          <p className="mt-4 text-center text-sm text-text-secondary">
            Demo account. Use fictional details.
            Passwords are not saved.
          </p>
        </div>
      </div>
    </div>
  );
}