"use client";

import Link from "next/link";
import { useState } from "react";

export default function HomePage() {
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Searching for: ${query}`);
  };

  const jobs = [
    { id: 1, title: "Frontend Developer", company: "Tech Corp", location: "Remote", type: "Full-time" },
    { id: 2, title: "Backend Engineer", company: "Cloud Systems", location: "Addis Ababa", type: "Part-time" },
    { id: 3, title: "UI/UX Designer", company: "Creative Studio", location: "Hybrid", type: "Contract" },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Find Your Dream Job Easily</h1>
        <p className="mt-3 text-lg opacity-90">Explore thousands of job opportunities and apply in seconds.</p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mt-6 flex justify-center">
          <input
            type="text"
            placeholder="Search for jobs, roles, or companies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-1/2 p-3 rounded-l-md border-none outline-none text-gray-800"
          />
          <button type="submit" className="bg-yellow-400 text-black px-6 py-3 rounded-r-md font-semibold">
            Search
          </button>
        </form>
      </section>

      {/* Featured Jobs */}
      <section className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Featured Jobs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-lg font-bold">{job.title}</h3>
              <p className="text-gray-600">{job.company}</p>
              <p className="text-sm text-gray-500">{job.location} • {job.type}</p>
              <Link href={`/jobs/${job.id}`} className="mt-3 inline-block text-blue-600 font-medium hover:underline">
                View Details →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-100 py-10 text-center">
        <h2 className="text-2xl font-bold">Are you a recruiter?</h2>
        <p className="mt-2 text-gray-600">Post your job openings and connect with top talent today!</p>
        <Link href="/post-job" className="mt-4 inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700">
          Post a Job
        </Link>
      </section>
    </main>
  );
}
