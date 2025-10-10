export default function Button({ children, className = '', variant = 'default', ...props }){
  const base = 'btn'
  const classes = [
    base,
    variant === 'primary' ? 'primary' :
    variant === 'ghost' ? 'ghost' :
    variant === 'danger' ? 'danger' : ''
  ].join(' ')
  return (
    <button className={`${classes} ${className}`.trim()} {...props}>{children}</button>
  )
}
