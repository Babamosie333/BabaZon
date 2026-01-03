import "./globals.css";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth";
import Link from "next/link";
import { CartProvider } from "@/context/CartContext";
import HeaderItems from "@/components/HeaderItems"; // We will update this for the cart count

const inter = Inter({ subsets: ["latin"] });

export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await auth();

  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider session={session}>
          <CartProvider>
            <div className="min-h-screen bg-gray-50 flex flex-col">
              {/* Main Amazon-style Header */}
              <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                      <span className="text-2xl font-black tracking-tighter text-white">
                        BABA<span className="text-yellow-400">ZON</span>
                      </span>
                    </Link>

                    {/* Search Bar (Desktop) */}
                    <div className="hidden md:flex flex-1 mx-10">
                      <div className="relative w-full flex">
                        <input
                          type="text"
                          placeholder="Search products..."
                          className="w-full px-4 py-2 rounded-l-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                        <button className="bg-yellow-400 hover:bg-yellow-500 px-5 rounded-r-md text-slate-900 font-bold">
                          🔍
                        </button>
                      </div>
                    </div>

                    {/* Navigation Items */}
                    <nav className="flex items-center space-x-8">
                      {/* User Account */}
                      <div className="hidden sm:block">
                        {session ? (
                          <div className="flex flex-col text-xs">
                            <span className="text-gray-400">Hello, {session.user?.name?.split(' ')[0]}</span>
                            <Link href="/api/auth/signout" className="font-bold hover:underline">Sign Out</Link>
                          </div>
                        ) : (
                          <div className="flex flex-col text-xs">
                            <span className="text-gray-400">Hello, Guest</span>
                            <Link href="/login" className="font-bold hover:underline">Sign In</Link>
                          </div>
                        )}
                      </div>

                      {/* Orders */}
                      <Link href="/orders" className="hidden md:flex flex-col text-xs">
                        <span className="text-gray-400">Returns</span>
                        <span className="font-bold">& Orders</span>
                      </Link>

                      {/* Real-time Cart Count Component */}
                      <HeaderItems />
                    </nav>
                  </div>
                </div>
              </header>

              {/* Page Content */}
              <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
                {children}
              </main>

              {/* Footer */}
              <footer className="bg-slate-900 text-white mt-auto">
                <div className="max-w-7xl mx-auto py-10 px-4 text-center">
                  <p className="text-sm text-gray-400">
                    © 2026 Babazon - BCA Resume Project. All rights reserved.
                  </p>
                </div>
              </footer>
            </div>
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
