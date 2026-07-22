interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  className?: string;
}

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  href,
  className = '' 
}: ButtonProps) {
  const baseStyles = 'px-6 sm:px-8 py-3 rounded-lg font-semibold tracking-wide transition-all duration-300 inline-block text-center transform hover:scale-105 whitespace-nowrap';
  
  const variantStyles = {
    primary: 'bg-gradient-to-r from-indigo-500 to-fuchsia-600 text-white shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/30',
    secondary: 'bg-slate-900 border border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white',
    outline: 'border-2 border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white hover:shadow-lg',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a 
        href={href} 
        className={combinedClassName}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  );
}
