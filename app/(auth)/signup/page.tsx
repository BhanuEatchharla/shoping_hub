"use client";

import {
  type FormEvent,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

import { useAppDispatch } from "@/store/hooks";
import { login } from "@/store/slices/authSlice";

import { signupUser } from "@/services/auth.service";

interface SignupForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type SignupErrors = Partial<
  Record<keyof SignupForm, string>
>;

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [formData, setFormData] =
    useState<SignupForm>({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

  const [errors, setErrors] =
    useState<SignupErrors>({});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    field: keyof SignupForm,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));

    setError("");
  };

  const validateForm = () => {
    const newErrors: SignupErrors = {};

    if (formData.fullName.trim().length < 3) {
      newErrors.fullName =
        "Enter at least 3 characters";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email =
        "Enter a valid email address";
    }

    if (formData.password.length < 8) {
      newErrors.password =
        "Password must contain at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading || !validateForm()) return;

    try {
      setLoading(true);
      setError("");

      const user = await signupUser(
        formData.fullName,
        formData.email,
        formData.password
      );

      dispatch(
        login({
          user,
          rememberMe: true,
        })
      );

      router.replace("/");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create an account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-[46%_54%]">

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

      <div className="flex items-center justify-center px-6 py-8 sm:px-12 lg:px-16 xl:px-20">
        <div className="animate-fade-up w-full max-w-[620px]">

          <div className="mb-5 flex justify-center">
            <Image
              src="/images/brand.png"
              alt="Shopify"
              width={280}
              height={96}
              priority
              className="h-auto w-44 mix-blend-multiply md:w-60"
            />
          </div>

          <h1 className="mb-8 text-center font-heading text-4xl font-semibold tracking-tight text-black sm:text-5xl xl:text-6xl">
            Create your account
          </h1>

          <form
            onSubmit={handleSignup}
            noValidate
            className="space-y-5"
          >
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600"
              >
                {error}
              </p>
            )}

            <Input
              id="fullName"
              name="fullName"
              label="Full name"
              type="text"
              autoComplete="name"
              value={formData.fullName}
              error={errors.fullName}
              onChange={(event) =>
                handleChange("fullName", event.target.value)
              }
            />

            <Input
              id="email"
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              value={formData.email}
              error={errors.email}
              onChange={(event) =>
                handleChange("email", event.target.value)
              }
            />

            <Input
              id="password"
              name="password"
              label="Password"
              type="password"
              autoComplete="new-password"
              value={formData.password}
              error={errors.password}
              onChange={(event) =>
                handleChange("password", event.target.value)
              }
            />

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

            <div className="pt-4">
              <Button
                type="submit"
                fullWidth
                loading={loading}
                disabled={loading}
                className="py-4 text-xl font-semibold md:text-2xl"
              >
                {loading
                  ? "Creating account..."
                  : "Create account"}
              </Button>
            </div>
          </form>

          <div className="mt-7 text-center">
            <p className="text-base text-foreground md:text-xl">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}