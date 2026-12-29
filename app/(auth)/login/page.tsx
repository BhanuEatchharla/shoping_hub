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

import { loginUser } from "@/services/auth.service";

interface LoginErrors {
  email?: string;
  password?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] =
    useState<LoginErrors>({});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validateForm = () => {
    const newErrors: LoginErrors = {};

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading || !validateForm()) return;

    try {
      setLoading(true);
      setError("");

      const user = await loginUser(email, password);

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
          : "Unable to log in."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-[47%_53%]">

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

      <div className="relative h-56 w-full lg:hidden">
        <Image
          src="/images/login.png"
          alt="Premium ivory headphones"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-16 xl:px-20">
        <div className="animate-fade-up w-full max-w-[620px]">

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

          <h1 className="mb-10 text-center font-heading text-5xl font-normal tracking-tight text-black md:text-6xl xl:text-7xl">
            Welcome back
          </h1>

          <form
            onSubmit={handleLogin}
            noValidate
            className="space-y-6"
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
              id="email"
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              value={email}
              error={errors.email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
                setErrors((prev) => ({
                  ...prev,
                  email: undefined,
                }));
              }}
            />

            <Input
              id="password"
              name="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              error={errors.password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
                setErrors((prev) => ({
                  ...prev,
                  password: undefined,
                }));
              }}
            />

            <div className="pt-3">
              <Button
                type="submit"
                fullWidth
                loading={loading}
                disabled={loading}
                className="py-4 text-xl md:text-2xl"
              >
                {loading ? "Logging in..." : "Log in"}
              </Button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-base text-foreground md:text-xl">
              New to Shopify?{" "}
              <Link
                href="/signup"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}