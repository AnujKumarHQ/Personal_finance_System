"use client"

import { Button } from "@/components/ui/button"
import { PlusIcon, SettingsIcon } from "lucide-react"
import Link from "next/link"

interface DashboardHeaderProps {
  onAddClick: () => void
}

export default function DashboardHeader({ onAddClick }: DashboardHeaderProps) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Financial Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">Track your income and expenses</p>
          </div>
          <div className="flex gap-3">
            <Link href="/settings">
              <Button variant="outline" size="icon">
                <SettingsIcon className="h-4 w-4" />
              </Button>
            </Link>
            <Button onClick={onAddClick} className="gap-2">
              <PlusIcon className="h-4 w-4" />
              Add Transaction
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
