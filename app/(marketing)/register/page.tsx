import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create your EasyATS account.",
}

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm text-center">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-sm">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary-foreground"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <span className="text-lg font-bold">EasyATS</span>
        </Link>

        <h1 className="mt-8 text-2xl font-bold">Create your account</h1>
        <p className="mt-2 text-muted-foreground">
          You&apos;ll be redirected to the app to sign up.
        </p>

        <Button size="lg" className="mt-8 w-full" asChild>
          <a href={siteConfig.dashboardUrl + "/register"}>
            Go to Sign Up
            <ArrowRight className="ml-1 h-4 w-4" />
          </a>
        </Button>

        <p className="mt-6 text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}
