"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = {};
export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(loginAction, initialState);
  return <main className="grid min-h-screen place-items-center bg-[#111] px-5 py-12"><div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"><Link href="/" className="text-sm text-stone-500 hover:text-black">← Back to website</Link><div className="mt-8 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-black text-lg font-black text-[#D4A72C]">ACM</div><h1 className="mt-5 text-2xl font-extrabold">Administrator login</h1><p className="mt-2 text-sm text-stone-500">UNCP ACM website management</p></div><form action={action} className="mt-8 space-y-5"><div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Email address</label><input id="email" name="email" type="email" required autoComplete="username" className="field"/></div><div><label htmlFor="password" className="mb-2 block text-sm font-semibold">Password</label><input id="password" name="password" type="password" required autoComplete="current-password" className="field"/></div>{state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}<button disabled={pending} className="btn-dark w-full disabled:opacity-60">{pending ? "Signing in..." : "Sign in"}</button></form><p className="mt-6 text-center text-xs text-stone-500">Authorized administrators only. Accounts are provisioned manually.</p></div></main>;
}
