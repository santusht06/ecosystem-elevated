"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Shield, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { registerSchema } from "@/validations/auth";
import { registerUser, selectAuthLoading, selectAuthError, clearError } from "@/store/slices/authSlice";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const isLoading = useSelector(selectAuthLoading);
  const authError = useSelector(selectAuthError);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data) => {
    dispatch(clearError());
    const result = await dispatch(registerUser(data));
    if (registerUser.fulfilled.match(result)) {
      toast.success("Welcome to AURA. Your account has been created.");
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16 bg-brand-bg">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-10 select-none">
          <Shield className="w-5 h-5 text-brand-text stroke-[1.5]" />
          <span className="text-sm font-normal tracking-widest text-brand-text">AURA</span>
        </div>

        <h1 className="text-2xl font-light tracking-tight text-center mb-2">
          Create your account.
        </h1>
        <p className="text-xs text-brand-text-muted text-center font-light mb-8">
          Join AURA to track orders, save your wishlist, and more.
        </p>

        {authError && (
          <div className="text-xs text-red-500 bg-red-50 border border-red-200 p-3 rounded-[12px] mb-6 text-center">
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            icon={User}
            error={errors.name?.message}
            {...registerField("name")}
          />

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            icon={Mail}
            error={errors.email?.message}
            {...registerField("email")}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Min. 8 characters"
              icon={Lock}
              error={errors.password?.message}
              helperText="Must include uppercase, lowercase, and a number"
              {...registerField("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[34px] p-1 text-brand-text-muted hover:text-brand-text cubic-transition cursor-pointer"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            icon={Lock}
            error={errors.confirmPassword?.message}
            {...registerField("confirmPassword")}
          />

          <Button type="submit" fullWidth size="lg" isLoading={isLoading} className="mt-2">
            Create Account
          </Button>
        </form>

        <p className="text-[10px] text-brand-text-muted font-light text-center mt-6 leading-relaxed">
          By creating an account, you agree to our{" "}
          <Link href="/terms" className="text-brand-accent hover:underline">Terms</Link> and{" "}
          <Link href="/privacy-policy" className="text-brand-accent hover:underline">Privacy Policy</Link>.
        </p>

        <div className="mt-6 text-center">
          <p className="text-xs text-brand-text-muted font-light">
            Already have an account?{" "}
            <Link href="/login" className="text-brand-accent hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
