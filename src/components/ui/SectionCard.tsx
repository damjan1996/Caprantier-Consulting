import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface SectionCardProps {
  children: ReactNode
  icon?: LucideIcon
  iconColor?: string
  iconBg?: string
  title?: string
  className?: string
  hover?: boolean
}

export default function SectionCard({
  children,
  icon: Icon,
  iconColor = 'text-primary',
  iconBg = 'bg-primary/10',
  title,
  className = '',
  hover = true,
}: SectionCardProps) {
  return (
    <div
      className={`
        min-w-0 p-4 sm:p-6 rounded-2xl border border-border bg-white
        ${hover ? 'transition-all duration-300 hover:bg-muted hover:border-border' : ''}
        ${className}
      `}
    >
      {(Icon || title) && (
        <div className="flex items-center gap-3 mb-4">
          {Icon && (
            <div className={`h-10 w-10 shrink-0 rounded-lg ${iconBg} ${iconColor} flex items-center justify-center`}>
              <Icon className="h-5 w-5" />
            </div>
          )}
          {title && (
            <h2 className="min-w-0 hyphens-auto text-lg sm:text-xl font-semibold text-foreground">{title}</h2>
          )}
        </div>
      )}
      {children}
    </div>
  )
}
