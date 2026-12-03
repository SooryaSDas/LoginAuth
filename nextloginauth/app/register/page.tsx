"use client";

import { useState } from "react";
import Link from "next/link";

type Errors = {
    name?: string;
    email?: string;
    password?: string;
    confirmpassword?: string;
}

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<Errors>({});

  const validateForm = (): Errors =>{
    const newErrors: Errors = {};

  }

  const handleSubmit = () => {};

  const inputStyle =
    "w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        className="w-full max-w-sm bg-white p-8 rounded-lg shadow-md space-y-4"
        onSubmit={handleSubmit}
      >
        <h1 className="text-2xl font-semibold text-center text-gray-900">
          Register
        </h1>
        <input
          type="text"
          placeholder="Enter fullname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputStyle}
        />

        <input
          type="email"
          placeholder="enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputStyle}
        />

        <input
          type="password"
          placeholder="enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputStyle}
        />

        <input
          type="password"
          placeholder="confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className={inputStyle}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Create account
        </button>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </main>
  );
}
