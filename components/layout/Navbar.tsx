"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Upload, LogOut, Settings, Shield,
  ChevronDown, Sparkles, Menu, X,
} from "lucide-react";

export function Navbar() {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const user = session?.user as { name?: string; email?: string; role?: string; plan?: string } | undefined;
  const initials = user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) ?? "U";

  return (
    <nav className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 ring-1 ring-indigo-500/30">
              <Sparkles className="h-4 w-4 text-indigo-400" />
            </div>
            <span className="font-display text-lg font-800 tracking-tight">
              Resume<span className="text-indigo-400">IQ</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {session ? (
              <>
                <NavLink href="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />}>Dashboard</NavLink>
                <NavLink href="/upload" icon={<Upload className="h-4 w-4" />}>Analyze</NavLink>
                {user?.role === "admin" && (
                  <NavLink href="/admin" icon={<Shield className="h-4 w-4" />}>Admin</NavLink>
                )}
              </>
            ) : (
              <>
                <NavLink href="/#features">Features</NavLink>
                <NavLink href="/#pricing">Pricing</NavLink>
              </>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {session ? (
              <div className="relative">
                <button
                  onClick={() => setUserOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/20 font-display text-xs font-700 text-indigo-400 ring-1 ring-indigo-500/30">
                    {initials}
                  </div>
                  <span className="hidden text-sm font-500 sm:block">{user?.name}</span>
                  {user?.plan === "pro" && (
                    <span className="hidden rounded-full bg-indigo-500/15 px-2 py-0.5 text-xs font-600 text-indigo-400 ring-1 ring-indigo-500/20 sm:block">
                      Pro
                    </span>
                  )}
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
                <AnimatePresence>
                  {userOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-border bg-card p-1 shadow-2xl"
                    >
                      <div className="border-b border-border px-3 py-2 mb-1">
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                      </div>
                      <DropdownItem href="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />}>Dashboard</DropdownItem>
                      <DropdownItem href="/upload" icon={<Upload className="h-4 w-4" />}>New Analysis</DropdownItem>
                      {user?.role === "admin" && (
                        <DropdownItem href="/admin" icon={<Shield className="h-4 w-4" />}>Admin Panel</DropdownItem>
                      )}
                      <DropdownItem href="/settings" icon={<Settings className="h-4 w-4" />}>Settings</DropdownItem>
                      <div className="mt-1 border-t border-border pt-1">
                        <button
                          onClick={() => signOut({ callbackUrl: "/" })}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 transition-colors hover:bg-red-500/10"
                        >
                          <LogOut className="h-4 w-4" />
                          Sign out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="rounded-lg px-4 py-2 text-sm font-500 text-muted-foreground transition-colors hover:text-foreground"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-600 text-white transition-colors hover:bg-indigo-500"
                >
                  Get started
                </Link>
              </div>
            )}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-lg p-2 transition-colors hover:bg-accent md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-border md:hidden"
            >
              <div className="py-3 space-y-1">
                {session ? (
                  <>
                    <MobileNavLink href="/dashboard">Dashboard</MobileNavLink>
                    <MobileNavLink href="/upload">Analyze Resume</MobileNavLink>
                    {user?.role === "admin" && <MobileNavLink href="/admin">Admin</MobileNavLink>}
                    <button
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <MobileNavLink href="/auth/login">Sign in</MobileNavLink>
                    <MobileNavLink href="/auth/register">Get started</MobileNavLink>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

function NavLink({ href, icon, children }: { href: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-500 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      {icon}
      {children}
    </Link>
  );
}

function MobileNavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="block rounded-lg px-3 py-2 text-sm font-500 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      {children}
    </Link>
  );
}

function DropdownItem({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent"
    >
      <span className="text-muted-foreground">{icon}</span>
      {children}
    </Link>
  );
}
