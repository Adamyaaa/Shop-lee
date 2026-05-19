"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import { registerUser } from "@/actions/auth/register";
import Button from "@/shared/components/UI/button";

const SignUp = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [signUpData, setSignUpData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!signUpData.name || !signUpData.email || !signUpData.password || !signUpData.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (signUpData.password !== signUpData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = await registerUser({
        name: signUpData.name,
        email: signUpData.email,
        password: signUpData.password,
      });

      if (result.error) {
        setError(result.error);
        setLoading(false);
        return;
      }

      // Successful registration -> automatically log the user in!
      const loginCallback = await signIn("credentials", {
        email: signUpData.email,
        password: signUpData.password,
        redirect: false,
      });

      if (loginCallback?.ok) {
        router.push("/admin");
      } else {
        setError(loginCallback?.error || "Registered successfully, but failed to log in automatically. Please log in manually.");
        setLoading(false);
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
      setError(errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-screen justify-center items-center h-screen bg-gray-200">
      <div className="w-5/6 lg:w-[480px] p-8 rounded-2xl shadow-md flex flex-col gap-5 bg-white border border-gray-200">
        <div className="flex flex-col gap-1 text-center mb-2">
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Create an Account</h2>
          <p className="text-sm text-gray-500">Join Shop-lee today and start exploring</p>
        </div>
        
        <form onSubmit={handleSignUp} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600">Full Name</label>
            <input
              type="text"
              required
              placeholder="John Doe"
              value={signUpData.name}
              className="border border-gray-200 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-gray-800 transition-all"
              onChange={(e) => setSignUpData({ ...signUpData, name: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600">Email Address</label>
            <input
              type="email"
              required
              placeholder="john@example.com"
              value={signUpData.email}
              className="border border-gray-200 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-gray-800 transition-all"
              onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={signUpData.password}
              className="border border-gray-200 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-gray-800 transition-all"
              onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600">Confirm Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={signUpData.confirmPassword}
              className="border border-gray-200 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-gray-800 transition-all"
              onChange={(e) => setSignUpData({ ...signUpData, confirmPassword: e.target.value })}
            />
          </div>

          <Button type="submit" disabled={loading} className="mt-2 w-full py-2.5">
            {loading ? "Creating Account..." : "Sign Up"}
          </Button>
        </form>

        {error && (
          <div className="text-red-600 text-xs px-3 py-2 rounded-lg text-center font-medium">
            {error}
          </div>
        )}

        <div className="text-center text-xs text-gray-500 mt-2">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-500 font-semibold hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
