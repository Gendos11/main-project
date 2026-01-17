export default function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `button button--${variant} ${className}`.trim()
  return <button type={type} className={classes} {...props} />
}
