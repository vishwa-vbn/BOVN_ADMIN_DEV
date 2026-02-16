// app/components/AdminLayoutContent.tsx
'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from '@/app/components/Sidebar';

export default function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-[100vh] bg-gray-50 dark:bg-gray-950">
      {/* Desktop sidebar – always visible, 20% width */}
      <div className="hidden lg:block lg:w-1/5 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <Sidebar onClose={() => {}} /> {/* no close needed on desktop */}
      </div>

      {/* Mobile drawer sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-[30%] max-w-xs
          transform transition-transform duration-300 lg:hidden
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-xl
        `}
      >
        <Sidebar onClose={() => setIsOpen(false)} />
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-gray-900/90 text-white rounded-full shadow-md hover:bg-gray-800"
        onClick={() => setIsOpen(true)}
      >
        <Menu size={24} />
      </button>

      {/* Main content – pushed by sidebar width on desktop */}
      <div className="flex-1 w-[70%]">
        <main className="p-0  h-[100dvh] ">{children}</main>
      </div>
    </div>
  );
}