"use client";

import Image from "next/image";
import { SignInButton, SignUpButton, SignOutButton, SignedIn, SignedOut, UserButton, useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";

export default function Home() {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      if (isSignedIn) {
        const sessionToken = await getToken({
          template: "backend_api"
        });
        setToken(sessionToken);
        console.log("Session token:", sessionToken);
      }
    };
    
    if (isLoaded) {
      fetchToken();
    }
  }, [isLoaded, isSignedIn, getToken]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <SignedOut>
            <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              Sign in to get started
            </h1>
            <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Create an account or sign in to access your personalized dashboard and features.
            </p>
          </SignedOut>

          <SignedIn>
            <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              Welcome back!
            </h1>
            <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              You're signed in. Your session token is ready to use for API calls.
            </p>
            {token && (
              <div className="w-full max-w-md">
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Your Token:
                </p>
                <code className="block w-full p-3 text-xs bg-zinc-100 dark:bg-zinc-900 rounded border border-zinc-200 dark:border-zinc-800 overflow-x-auto">
                  {token.substring(0, 50)}...
                </code>
              </div>
            )}
          </SignedIn>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]">
                Sign In
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]">
                Sign Up
              </button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <a
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="dark:invert"
                src="/vercel.svg"
                alt="Vercel logomark"
                width={16}
                height={16}
              />
              Deploy Now
            </a>
            <a
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
          </SignedIn>
        </div>

        {/* User profile button in bottom right when signed in */}
        <SignedIn>
          <div className="fixed bottom-8 right-8">
            <UserButton afterSignOutUrl="/" />
          </div>
        </SignedIn>
      </main>
    </div>
  );
}
