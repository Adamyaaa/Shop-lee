"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import Button from "@/shared/components/UI/button";

const Login = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const callback = await signIn("credentials", {
        ...loginData,
        redirect: false,
      });

      if (callback?.ok) {
        router.push("/admin");
      } else if (callback?.error) {
        setError(callback.error || "Invalid email or password.");
      } else {
        setError("An unexpected error occurred.");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Something went wrong.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-screen justify-center items-center h-screen bg-gray-200">
      <div className="w-5/6 lg:w-[450px] p-8 rounded-2xl shadow-md flex flex-col gap-5 bg-white border border-gray-200">
        <div className="flex flex-col gap-1 text-center mb-2">
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Welcome Back</h2>
          <p className="text-sm text-gray-500">Sign in to your Shop-lee account</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600">Email Address</label>
            <input
              type="email"
              required
              placeholder="john@example.com"
              value={loginData.email}
              className="border border-gray-200 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-gray-800 transition-all"
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={loginData.password}
              className="border border-gray-200 rounded-lg p-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-gray-800 transition-all"
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            />
          </div>

          <Button type="submit" disabled={loading} className="mt-2 w-full py-2.5">
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        {error && (
          <div className="text-red-600 text-xs px-3 py-2 rounded-lg text-center font-medium bg-red-50 border border-red-100">
            {error}
          </div>
        )}

        <div className="text-center text-xs text-gray-500 mt-2">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-blue-500 font-semibold hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
