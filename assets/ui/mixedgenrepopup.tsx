"use client";
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function MixedGenrePopup() {
  const [open, setOpen] = useState(false);

  // Optional: close popup on ESC key
  useEffect(() => {
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div className="p-4">
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700 transition-all"
      >
        Where do I cache?
      </button>

      {/* Popup */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          ></div>

          {/* Popup container */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh] p-6 text-gray-800 transition-all">
              {/* Close button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition"
              >
                <X size={22} />
              </button>

              {/* Title */}
              <h2 className="text-2xl font-semibold mb-4 text-emerald-700">
                Understanding Frontend vs Backend Caching
              </h2>

              <p className="text-gray-700 mb-4">
                Knowing when to use frontend vs backend caching is crucial for
                building fast and efficient full-stack apps.
              </p>

              {/* Frontend Caching */}
              <section className="mb-6">
                <h3 className="text-lg font-semibold text-emerald-600 mb-2">
                  FRONTEND CACHING
                </h3>
                <p className="text-sm text-gray-700 mb-2">
                  Used inside your React/Next.js frontend to avoid re-fetching
                  data from your API.
                </p>

                <pre className="bg-gray-900 text-green-400 text-sm p-4 rounded-lg overflow-x-auto font-mono">
{`import useSWR from 'swr'
import axios from 'axios'

const fetcher = (url: string) => axios.get(url).then(res => res.data)

export default function UserProfile() {
  const { data, error, isLoading } = useSWR('/api/user', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  })

  if (error) return <p>Error loading user</p>
  if (isLoading) return <p>Loading...</p>

  return <div>Welcome back, {data.name}</div>
}`}
                </pre>
              </section>

              {/* Backend Caching */}
              <section>
                <h3 className="text-lg font-semibold text-emerald-600 mb-2">
                  BACKEND CACHING
                </h3>
                <p className="text-sm text-gray-700 mb-2">
                  Used inside your server (API routes or backend services) to
                  store results that are expensive to compute.
                </p>

                <pre className="bg-gray-900 text-green-400 text-sm p-4 rounded-lg overflow-x-auto font-mono">
{`// Install Redis + ioredis
npm install ioredis

// lib/redis.ts
import Redis from 'ioredis'
export const redis = new Redis(process.env.REDIS_URL)

// In your Next.js API Route (/api/products)
import { NextResponse } from 'next/server'
import { redis } from '@/lib/redis'
import prisma from '@/lib/prisma'

export async function GET() {
  const cacheKey = 'products:list'
  const cached = await redis.get(cacheKey)

  if (cached) {
    console.log('Serving from cache')
    return NextResponse.json(JSON.parse(cached))
  }

  const products = await prisma.product.findMany()
  await redis.set(cacheKey, JSON.stringify(products), 'EX', 600)

  console.log('Serving from DB')
  return NextResponse.json(products)
}`}
                </pre>
              </section>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
