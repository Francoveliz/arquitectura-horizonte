"use client"
interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  onClick?: () => void
}

export function Logo({ className = "", size = "md", onClick = () => { } }: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-6", // usa w fija para centrar mejor
    md: "h-8 w-8",
    lg: "h-12 w-12",
  }

  return (
    <div className={`flex items-center gap-2 ${className}`} onClick={onClick}>
      <div className="bg-gradient-to-br from-primary to-accent rounded-lg p-1.5 flex items-center justify-center">
        <svg
          className={`${sizeClasses[size]} text-primary-foreground`}
          viewBox="0 0 24 24"
          preserveAspectRatio="xMidYMid meet"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          display="block"
        >
          <path d="M12 2C11.4477 2 11 2.44772 11 3V5.12603C9.3264 5.57094 8.02919 6.94814 8.00218 8.68498L5.69391 14.8714C5.44465 15.5587 5.84141 16.3218 6.52872 16.571L6.84734 16.6871C7.53465 16.9364 8.29772 16.5396 8.54698 15.8523L10.5939 10H13.4061L15.453 15.8523C15.7023 16.5396 16.4653 16.9364 17.1527 16.6871L17.4713 16.571C18.1586 16.3218 18.5553 15.5587 18.3061 14.8714L15.9978 8.68498C15.9708 6.94814 14.6736 5.57094 13 5.12603V3C13 2.44772 12.5523 2 12 2ZM12 6C13.1046 6 14 6.89543 14 8C14 9.10457 13.1046 10 12 10C10.8954 10 10 9.10457 10 8C10 6.89543 10.8954 6 12 6Z" />
        </svg>
      </div>
      <span className="font-bold text-foreground text-xl">A.H.</span>
    </div>
  )
}
