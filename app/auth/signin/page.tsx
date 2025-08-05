"use client";

import { login } from "@/lib/auth";
import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg text-center space-y-6">
        <div>
          <h2 className="text-3xl font-extrabold text-indigo-600 mb-2">
            Welcome to the JOB Dashboard
          </h2>
          <p className="text-gray-600">
            Sign in to post jobs or apply for opportunities
          </p>
        </div>

        <div>
          <button onClick={login}
            type="button"
            className="inline-flex items-center justify-center w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <svg
              className="w-6 h-6 mr-2"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              {/* GitHub logo */}
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 0C5.37 0 0 5.373 0 12a12.01 12.01 0 008.208 11.385c.6.11.82-.26.82-.577v-2.234c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.086 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.42-1.305.763-1.605-2.665-.3-5.467-1.335-5.467-5.932 0-1.31.47-2.38 1.236-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.323 3.3 1.23a11.52 11.52 0 016 0c2.292-1.553 3.3-1.23 3.3-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.63-5.48 5.922.43.37.823 1.103.823 2.222v3.293c0 .32.217.694.825.576A12.012 12.012 0 0024 12c0-6.627-5.373-12-12-12z"
              />
            </svg>
            <span>Continue with GitHub</span>
          </button>
        </div>

        <div className="text-xs text-gray-500">
          By signing in, you agree to our{" "}
          <Link href="/terms">
            <a className="underline hover:text-indigo-600">Terms of Service</a>
          </Link>{" "}
          and{" "}
          <Link href="/privacy">
            <a className="underline hover:text-indigo-600">Privacy Policy</a>
          </Link>
          .
        </div>
      </div>
    </div>
  );
}
