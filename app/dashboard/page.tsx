'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { User } from '@supabase/supabase-js'

type Domain = {
  id: string
  name: string
  user_id: string
  created_at: string
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [domain, setDomain] = useState('')
  const [domains, setDomains] = useState<Domain[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false) // ✅ NEW

  const fetchDomains = async (userId: string) => {
    const { data, error } = await supabase
      .from('domains')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setDomains(data)
    }
  }

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser()

      if (!data.user) {
        window.location.href = '/login'
        return
      }

      setUser(data.user)
      await fetchDomains(data.user.id)
      setLoading(false)
    }

    init()
  }, [])

  // 🚀 CREATE DOMAIN (UPGRADE)
  const handleCreate = async () => {
    if (!domain) {
      alert('กรุณาใส่ชื่อ domain')
      return
    }

    // ❗ กันชื่อซ้ำ
    const exists = domains.find((d) => d.name === domain)
    if (exists) {
      alert('ชื่อ domain นี้ถูกใช้แล้ว')
      return
    }

    setCreating(true)

    const { data: userData } = await supabase.auth.getUser()
    const currentUser = userData.user

    if (!currentUser) {
      alert('กรุณา login')
      setCreating(false)
      return
    }

    const { error } = await supabase.from('domains').insert([
      {
        name: domain,
        user_id: currentUser.id,
      },
    ])

    if (error) {
      alert(error.message)
    } else {
      setDomain('')
      await fetchDomains(currentUser.id)
    }

    setCreating(false)
  }

  // 🗑 DELETE DOMAIN (NEW)
  const handleDelete = async (id: string) => {
    const confirmDelete = confirm('ลบ domain นี้?')
    if (!confirmDelete) return

    const { error } = await supabase.from('domains').delete().eq('id', id)

    if (!error && user) {
      fetchDomains(user.id)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl mb-2">🚀 Dashboard</h1>
      <p className="mb-6 text-gray-400">Welcome: {user?.email}</p>

      {/* CREATE */}
      <div className="flex gap-2 mb-10">
        <input
          placeholder="yourname"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="p-2 text-black rounded w-64"
        />

        <button
          onClick={handleCreate}
          disabled={creating}
          className="bg-cyan-400 px-4 py-2 text-black rounded hover:scale-105 transition disabled:opacity-50"
        >
          {creating ? 'Creating...' : 'Create'}
        </button>
      </div>

      {/* LIST */}
      <div>
        <h2 className="text-xl mb-4">Your Domains</h2>

        {domains.length === 0 ? (
          <p className="text-gray-500">ยังไม่มี domain</p>
        ) : (
          <div className="grid gap-4">
            {domains.map((d) => (
              <div
                key={d.id}
                className="border border-gray-700 p-4 rounded flex justify-between items-center hover:bg-gray-900 transition"
              >
                <span className="font-mono text-cyan-400">
                  {d.name}.dobby.xyz
                </span>

                <button
                  onClick={() => handleDelete(d.id)}
                  className="text-red-400 hover:text-red-600 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}