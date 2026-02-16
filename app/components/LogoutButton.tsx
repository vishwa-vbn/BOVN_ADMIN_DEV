// components/LogoutButton.tsx
'use client'

import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function LogoutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include', 
      })

      if (response.ok) {
        window.location.href = '/login'
      } else {
        alert('Logout failed. Please try again.')
      }
    } catch (error) {
      console.error('Logout error:', error)
      alert('Something went wrong during logout')
    }
  }

  return (
    <button
      onClick={handleLogout}
      className="flex items-center px-3 py-3 rounded-lg hover:bg-red-700/30 transition w-full text-left"
    >
      <LogOut size={20} className="mr-3" />
      Logout
    </button>
  )
}