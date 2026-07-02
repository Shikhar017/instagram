"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookSquare } from "react-icons/fa";

export default function LoginForm() {
  return (
    <div className="w-full">

      {/* Login Card */}
      <div className="border border-[#363636] bg-black px-10 py-8">

        {/* Instagram Logo */}
        <div className="flex justify-center mb-10">
          <Image
            src="/icons/instagram.svg"
            alt="Instagram"
            width={175}
            height={55}
            priority
          />
        </div>

        {/* Username */}
        <input
          type="text"
          placeholder="Phone number, username, or email"
          className="w-full h-11 rounded bg-[#121212] border border-[#363636] px-3 text-sm placeholder:text-gray-400 outline-none focus:border-gray-500 mb-2"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full h-11 rounded bg-[#121212] border border-[#363636] px-3 text-sm placeholder:text-gray-400 outline-none focus:border-gray-500"
        />

        {/* Login */}
        <button
          className="w-full mt-4 h-9 rounded-lg bg-[#0095F6] hover:bg-[#1877f2] transition font-semibold text-sm"
        >
          Log in
        </button>

        {/* OR */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-[#363636]" />
          <span className="mx-4 text-xs text-gray-400 font-semibold">
            OR
          </span>
          <div className="flex-1 h-px bg-[#363636]" />
        </div>

        {/* Facebook */}
        <button className="flex items-center justify-center gap-2 w-full text-[#4EA8FF] font-semibold text-sm">
          <FaFacebookSquare size={20} />
          Log in with Facebook
        </button>

        {/* Forgot */}
        <div className="text-center mt-5">
          <Link
            href="#"
            className="text-xs text-[#E0F1FF]"
          >
            Forgotten password?
          </Link>
        </div>

      </div>

      {/* Signup Card */}

      <div className="border border-[#363636] mt-3 py-6 text-center text-sm">

        Don't have an account?{" "}

        <Link
          href="#"
          className="text-[#0095F6] font-semibold"
        >
          Sign up
        </Link>

      </div>

      {/* App */}

      <div className="mt-6 text-center">

        <p className="text-sm mb-5">
          Get the app.
        </p>

        <div className="flex justify-center gap-2">

          <Image
            src="/images/googleplay.png"
            alt=""
            width={135}
            height={40}
          />

          <Image
            src="/images/microsoft.png"
            alt=""
            width={135}
            height={40}
          />

        </div>

      </div>

    </div>
  );
}