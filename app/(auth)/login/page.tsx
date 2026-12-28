"use client";

import { FormEvent, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

import {
  useAppDispatch,
  useAppSelector,
} from "@/store/hooks";

import { login } from "@/store/slices/authSlice";

interface LoginErrors {
  email?: string;
  password?: string;
}

export default function LoginPage() {
  const router = useRouter();

  const dispatch = useAppDispatch();

  const savedUser = useAppSelector(
    (state) => state.auth.user
  );

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [rememberMe, setRememberMe] =
    useState(false);

  const [errors, setErrors] =
    useState<LoginErrors>({});

  const [showHelp, setShowHelp] =
    useState(false);

  // Login validation

  const validateForm = () => {
    const newErrors: LoginErrors = {};

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email =
        "Email address is required";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email =
        "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password =
        "Password is required";
    } else if (password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle Login

  const handleLogin = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const normalizedEmail =
      email.trim().toLowerCase();

    const user =
      savedUser?.email === normalizedEmail
        ? savedUser
        : {
            name:
              normalizedEmail ===
              "bhanu@example.com"
                ? "Bhanu Prakash"
                : normalizedEmail.split("@")[0],

            email: normalizedEmail,

            phone: "",
          };

    dispatch(
      login({
        user,
        rememberMe,
      })
    );

    router.replace("/");
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-[47%_53%]">

      {/* Desktop Image */}

      <div className="relative hidden min-h-screen overflow-hidden lg:block">
        <Image
          src="/images/login.png"
          alt="Premium ivory headphones"
          fill
          priority
          sizes="47vw"
          className="animate-fade-in object-cover"
        />
      </div>

      {/* Mobile Image */}

      <div className="relative h-56 w-full lg:hidden">
        <Image
          src="/images/login.webp"
          alt="Premium ivory headphones"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Login Content */}

      <div className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-16 xl:px-20">
        <div className="animate-fade-up w-full max-w-[620px]">

          {/* Shopify Logo */}

          <div className="mb-6 flex justify-center">
            <Image
              src="/images/brand.png"
              alt="Shopify"
              width={300}
              height={103}
              priority
              className="h-auto w-48 mix-blend-multiply md:w-64"
            />
          </div>

          {/* Heading */}

          <h1 className="mb-10 text-center font-heading text-5xl font-normal tracking-tight text-black md:text-6xl xl:text-7xl">
            Welcome back
          </h1>

          {/* Login Form */}

          <form
            onSubmit={handleLogin}
            noValidate
            className="space-y-6"
          >
            <Input
              id="email"
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              value={email}
              error={errors.email}
              onChange={(event) => {
                setEmail(event.target.value);

                setErrors((previous) => ({
                  ...previous,
                  email: undefined,
                }));
              }}
            />

            <Input
              id="password"
              name="password"
              label="Password"
              type="password"
              autoComplete="off"
              value={password}
              error={errors.password}
              onChange={(event) => {
                setPassword(event.target.value);

                setErrors((previous) => ({
                  ...previous,
                  password: undefined,
                }));
              }}
            />

            {/* Remember Me */}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(
                      event.target.checked
                    )
                  }
                  className="h-5 w-5 cursor-pointer rounded border-border"
                />

                <span className="text-sm text-foreground md:text-lg">
                  Remember me
                </span>
              </label>

              <button
                type="button"
                onClick={() =>
                  setShowHelp(
                    (previous) => !previous
                  )
                }
                className="text-sm font-medium text-primary underline underline-offset-4 transition-opacity hover:opacity-70 md:text-lg"
              >
                Forgot password?
              </button>
            </div>

            {showHelp && (
              <div className="rounded-xl bg-secondary/50 p-4 text-sm text-primary">
                This is a frontend demo. Use a
                fictional email address and any
                password containing at least six
                characters.
              </div>
            )}

            {/* Login Button */}

            <div className="pt-3">
              <Button
                type="submit"
                fullWidth
                className="py-4 text-xl md:text-2xl"
              >
                Log in
              </Button>
            </div>
          </form>

          {/* Signup Navigation */}

          <div className="mt-8 text-center">
            <p className="text-base text-foreground md:text-xl">
              New to Shopify?{" "}

              <Link
                href="/signup"
                className="font-semibold text-primary underline underline-offset-4 transition-opacity duration-300 hover:opacity-70"
              >
                Sign up
              </Link>
            </p>
          </div>

          <p className="mt-4 text-center text-sm text-text-secondary">
            Demo store · Use fictional login details.
          </p>
        </div>
      </div>
    </div>
  );
}