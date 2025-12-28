import Link from "next/link";
import { Search } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-4 md:p-6">
        <div className="flex gap-6">
          <Link href="/about" className="text-sm text-gray-700 hover:underline">
            About
          </Link>
          <Link href="/store" className="text-sm text-gray-700 hover:underline">
            Store
          </Link>
        </div>
        <div className="flex gap-4 items-center">
          <Link href="/login" className="text-sm text-gray-700 hover:underline">
            Sign in
          </Link>
        </div>
      </header>

      {/* Main Content - Google-style centered */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 -mt-20">
        {/* Logo/Title */}
        <h1 className="text-6xl md:text-7xl font-bold mb-8 text-center">
          <span className="text-blue-600">Tutor</span>
          <span className="text-red-500">H</span>
          <span className="text-yellow-500">e</span>
          <span className="text-blue-600">l</span>
          <span className="text-green-500">p</span>
          <span className="text-red-500">e</span>
          <span className="text-blue-600">r</span>
        </h1>

        {/* Search Bar */}
        <div className="w-full max-w-2xl">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search for tests, topics, or categories..."
              className="w-full pl-12 pr-4 py-4 text-base border border-gray-300 rounded-full shadow-sm hover:shadow-md focus:shadow-md focus:outline-none focus:border-blue-500 transition-shadow"
            />
          </div>

          {/* Quick Links / Suggestions */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/tests/driving-theory"
              className="px-4 py-2 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-full border border-gray-200 transition-colors"
            >
              🚗 Driving Theory
            </Link>
            <Link
              href="/tests/life-in-uk"
              className="px-4 py-2 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-full border border-gray-200 transition-colors"
            >
              🇬🇧 Life in UK
            </Link>
            <Link
              href="/tests/javascript"
              className="px-4 py-2 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-full border border-gray-200 transition-colors"
            >
              💻 JavaScript
            </Link>
            <Link
              href="/tests/react"
              className="px-4 py-2 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-full border border-gray-200 transition-colors"
            >
              ⚛️ React
            </Link>
            <Link
              href="/tests/typescript"
              className="px-4 py-2 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-full border border-gray-200 transition-colors"
            >
              📘 TypeScript
            </Link>
            <Link
              href="/tests/system-design"
              className="px-4 py-2 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-full border border-gray-200 transition-colors"
            >
              🏗️ System Design
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-between text-sm text-gray-600">
            <div className="flex gap-6 mb-2 md:mb-0">
              <Link href="/advertising" className="hover:underline">
                Advertising
              </Link>
              <Link href="/business" className="hover:underline">
                Business
              </Link>
              <Link href="/how-it-works" className="hover:underline">
                How it works
              </Link>
            </div>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:underline">
                Privacy
              </Link>
              <Link href="/terms" className="hover:underline">
                Terms
              </Link>
              <Link href="/settings" className="hover:underline">
                Settings
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
