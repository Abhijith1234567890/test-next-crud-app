"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Register() {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", email: "", password: "" })

  const handleSubmit = async (e) => {
    e.preventDefault()

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      router.push("/login")
    } else {
      const data = await res.json()
      alert(data.message || "Registration failed")
    }
  }

  return (
    <main className="auth-shell">
      <form onSubmit={handleSubmit} className="auth-card space-y-4">
        <div>
          <h1 className="text-2xl">Register</h1>
        </div>

        <div>
          <label className="label" htmlFor="name">Name</label>
          <input
            id="name"
            className="input"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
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

        <button className="btn btn-primary w-full">Register</button>
      </form>
    </main>
  )
}
