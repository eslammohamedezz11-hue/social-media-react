import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, ChevronDown, KeyRound } from "lucide-react";
import axios from "axios";
import type {
  ChangePasswordProps,
  PasswordForm,
  PasswordInputProps,
  PasswordResponse,
} from "../types/password";

const required = "This field is required.";

export default function ChangePassword({ email, onTokenChange }: ChangePasswordProps) {
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const id = useId();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PasswordForm>();

  function toggleForm() {
    reset();
    setSuccessMessage("");
    setShowForm(!showForm);
  }

  function showError(message: string) {
    setError("root", { message });
  }

  async function changePassword({ password, newPassword }: PasswordForm) {
    const token = localStorage.getItem("userToken");
    if (!token) return showError("Please sign in again.");

    let result: PasswordResponse;
    try {
      const response = await axios.patch<PasswordResponse>(
        "https://route-posts.routemisr.com/users/change-password",
        { password, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      result = response.data;
    } catch (error) {
      const status = axios.isAxiosError(error) ? error.response?.status : undefined;

      if (status === 401) return showError("Please sign in again.");
      if (status === 400 || status === 422) {
        return showError("Check your current password and the new password requirements.");
      }
      return showError("Could not confirm the change. Check your connection.");
    }

    if (!result?.success) {
      return showError("Could not change your password. Check your details.");
    }

    toggleForm();
    if (localStorage.getItem("userToken") !== token) return;

    const newToken = result.data?.token;
    if (!newToken) {
      localStorage.removeItem("userToken");
      setSuccessMessage("Password changed. Please sign in again with your new password.");
      return;
    }

    localStorage.setItem("userToken", newToken);
    onTokenChange?.(newToken);
    setSuccessMessage("Password changed successfully.");
  }

  return (
    <div className="mt-5 border-t border-slate-200 pt-4">
      <button
        type="button"
        onClick={toggleForm}
        disabled={isSubmitting}
        aria-expanded={showForm}
        aria-controls={showForm ? id : undefined}
        className="flex items-center gap-2 rounded-lg text-sm font-semibold text-blue-700 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <KeyRound size={17} aria-hidden="true" />
        Change password
        <ChevronDown size={16} className={showForm ? "rotate-180" : ""} aria-hidden="true" />
      </button>

      {successMessage && (
        <p role="status" className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-800">
          <CheckCircle2 size={17} className="shrink-0" /> {successMessage}
        </p>
      )}

      {showForm && (
        <form id={id} onSubmit={handleSubmit(changePassword)} className="mt-4 max-w-md space-y-3">
          {email && <input name="username" autoComplete="username" value={email} hidden readOnly />}

          <PasswordInput
            label="Current password"
            field={register("password", { required })}
            error={errors.password?.message}
            readOnly={isSubmitting}
          />

          <PasswordInput
            label="New password"
            field={register("newPassword", {
              required,
              validate: (value, form) =>
                value !== form.password || "Choose a different password.",
            })}
            error={errors.newPassword?.message}
            readOnly={isSubmitting}
          />

          <PasswordInput
            label="Confirm new password"
            field={register("confirmPassword", {
              required,
              validate: (value, form) =>
                value === form.newPassword || "The passwords do not match.",
            })}
            error={errors.confirmPassword?.message}
            readOnly={isSubmitting}
          />

          {errors.root && <p role="alert" className="text-sm text-red-700">{errors.root.message}</p>}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {isSubmitting ? "Saving..." : "Save password"}
            </button>
            <button
              type="button"
              onClick={toggleForm}
              disabled={isSubmitting}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function PasswordInput({ label, field, error, readOnly }: PasswordInputProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-slate-800">
        {label}
      </label>
      <input
        {...field}
        id={id}
        type="password"
        readOnly={readOnly}
        autoComplete={field.name === "password" ? "current-password" : "new-password"}
        aria-invalid={!!error}
        aria-describedby={error ? id + "-error" : undefined}
        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 aria-invalid:border-red-500"
      />
      {error && (
        <p id={id + "-error"} role="alert" className="mt-1 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
