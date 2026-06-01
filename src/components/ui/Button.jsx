import React from 'react'
import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-acid text-dark font-semibold hover:bg-acid-glow shadow-acid hover:shadow-acid-lg',
  outline: 'border border-acid/30 text-acid hover:border-acid hover:bg-acid/5',
  ghost: 'text-gray-light hover:text-acid hover:bg-acid/5',
  danger: 'border border-red-500/30 text-red-400 hover:border-red-500 hover:bg-red-500/5',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export const Button = ({
  children, variant = 'primary', size = 'md',
  onClick, disabled, loading, className = '', icon, ...props
}) => {
  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center gap-2 rounded-lg font-sans transition-all duration-200
        disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon ? (
        <span className="w-4 h-4">{icon}</span>
      ) : null}
      {children}
    </motion.button>
  )
}
