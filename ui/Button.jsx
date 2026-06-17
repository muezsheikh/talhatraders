import Link from 'next/link'

const variants = {
  primary: 'bg-[#B47A00] hover:bg-[#D89A00] text-white shadow-lg hover:shadow-[#B47A00]/30',
  secondary: 'border-2 border-[#B47A00] text-[#B47A00] hover:bg-[#B47A00] hover:text-white',
  ghost: 'text-white hover:text-[#D89A00]',
  whatsapp: 'bg-[#25D366] hover:bg-[#20BA5C] text-white shadow-lg hover:shadow-[#25D366]/40',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-300 cursor-pointer'
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}