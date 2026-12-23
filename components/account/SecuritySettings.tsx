"use client";

import {
  type FormEvent,
  useState,
} from "react";

import { LockKeyhole } from "lucide-react";

import Modal from "@/components/common/Modal";

import Input from "@/components/common/Input";

import Button from "@/components/common/Button";

export default function SecuritySettings() {
  const [isOpen, setIsOpen] =
    useState(false);

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState(false);

  const handleClose = () => {
    setNewPassword("");

    setConfirmPassword("");

    setError("");

    setSuccess(false);

    setIsOpen(false);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    if (newPassword.length < 6) {
      setError(
        "Password must contain at least 6 characters"
      );

      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");

      return;
    }

    // Frontend validation demo only

    setNewPassword("");

    setConfirmPassword("");

    setSuccess(true);
  };

  return (
    <>
      <section
        className="
          flex flex-wrap
          items-center
          justify-between
          gap-5
          border-b
          border-neutral-400
          px-1 py-6
        "
      >
        <div className="flex items-center gap-4">
          <LockKeyhole
            size={31}
            strokeWidth={1.6}
          />

          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Security
          </h2>
        </div>

        <Button
          variant="outline"
          onClick={() => setIsOpen(true)}
          className="py-3! text-base!"
        >
          Change password
        </Button>
      </section>

      {isOpen && (
        <Modal
          isOpen={isOpen}
          title="Change password"
          onClose={handleClose}
        >
          {success ? (
            <div>
              <div className="rounded-xl bg-secondary/60 p-5 text-primary">
                Password validation passed.
                This demo does not save or change
                your login password.
              </div>

              <Button
                onClick={handleClose}
                fullWidth
                className="mt-6"
              >
                Close
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
            >
              <p className="rounded-xl bg-secondary/40 p-4 text-sm text-primary">
                Frontend demonstration only.
                Use fictional passwords.
                No password will be stored.
              </p>

              <Input
                id="new-password"
                label="New password"
                type="password"
                autoComplete="off"
                value={newPassword}
                onChange={(event) => {
                  setNewPassword(
                    event.target.value
                  );

                  setError("");
                }}
              />

              <Input
                id="confirm-new-password"
                label="Confirm password"
                type="password"
                autoComplete="off"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(
                    event.target.value
                  );

                  setError("");
                }}
              />

              {error && (
                <p
                  role="alert"
                  className="text-sm text-error"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-2 gap-4 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClose}
                  fullWidth
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  fullWidth
                >
                  Validate
                </Button>
              </div>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}