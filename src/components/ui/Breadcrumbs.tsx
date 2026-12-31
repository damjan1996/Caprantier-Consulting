import Link from '@/components/ui/IntentLink'
import { ChevronRight, Home } from 'lucide-react'
import { clsx } from 'clsx'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
}

export default function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={clsx('flex flex-wrap items-center gap-x-1 gap-y-2 text-sm', className)}
    >
      <Link
        href="/"
        className="-my-3 -mx-3 flex size-11 shrink-0 items-center justify-center text-muted-foreground hover:text-primary transition-colors"
        aria-label="Startseite"
      >
        <Home className="h-4 w-4" />
      </Link>
      {items.map((item, index) => (
        <span key={index} className="flex max-w-full items-center gap-1">
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          {item.href ? (
            <Link
              href={item.href}
              className="-my-3 inline-flex min-h-11 items-center whitespace-nowrap text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-foreground hyphens-auto" aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
