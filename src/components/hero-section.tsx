
"use client";
import { useState, useEffect } from "react";

export function HeroSection() {
  const [hydrated, setHydrated] = useState(false);
  const [form, setForm] = useState({
    businessDescription: "",
    businessGoals: "",
    userExpertise: ""
  });

  useEffect(() => {
    setHydrated(true); // Ensures this runs only on client
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (!hydrated) {
    // Prevent SSR mismatch by using defaultValue before hydration
    return (
      <section className="p-6 text-center">
        <h1 className="text-3xl font-bold">Welcome to InFlowCash</h1>
        <p className="text-lg">Your AI Business Consultant</p>
        <form className="space-y-4">
          <textarea
            name="businessDescription"
            placeholder="Describe your business..."
            defaultValue=""
            className="w-full rounded border p-2"
          />
          <input
            name="businessGoals"
            placeholder="What are your specific goals?"
            defaultValue=""
            className="w-full rounded border p-2"
          />
          <input
            name="userExpertise"
            placeholder="Your expertise level"
            defaultValue=""
            className="w-full rounded border p-2"
          />
          <button type="submit" className="rounded bg-blue-500 px-4 py-2 text-white">
            Get Started
          </button>
        </form>
      </section>
    );
  }

  // After hydration, use controlled values
  return (
    <section className="p-6 text-center">
      <h1 className="text-3xl font-bold">Welcome to InFlowCash</h1>
      <p className="text-lg">Your AI Business Consultant</p>
      <form className="space-y-4">
        <textarea
          name="businessDescription"
          placeholder="Describe your business..."
          value={form.businessDescription}
          onChange={handleChange}
          className="w-full rounded border p-2"
        />
        <input
          name="businessGoals"
          placeholder="What are your specific goals?"
          value={form.businessGoals}
          onChange={handleChange}
          className="w-full rounded border p-2"
        />
        <input
          name="userExpertise"
          placeholder="Your expertise level"
          value={form.userExpertise}
          onChange={handleChange}
          className="w-full rounded border p-2"
        />
        <button type="submit" className="rounded bg-blue-500 px-4 py-2 text-white">
          Get Started
        </button>
      </form>
    </section>
  );
}
