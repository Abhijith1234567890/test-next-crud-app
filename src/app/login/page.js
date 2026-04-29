"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Login() {
  const router = useRouter()
  const [form, setForm] = useState({ email: "", password: "" })

  const handleSubmit = async (e) => {
    e.preventDefault()

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      router.push("/dashboard")
    } else {
      alert("Login failed")
    }
  }

  return (
    <main className="auth-shell">
      <form onSubmit={handleSubmit} className="auth-card space-y-4">
        <div>
          <h1 className="text-2xl">Login</h1>
        </div>

        <div>
          <label className="label" htmlFor="email">Email</label>
          <input
            id="email"
            className="input"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div>
          <label className="label" htmlFor="password">Password</label>
          <input
            id="password"
            className="input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <button className="btn btn-primary w-full">Login</button>
      </form>
    </main>
  )
}
