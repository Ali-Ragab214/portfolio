export default function WatchCard({
  as: Tag = 'div',
  className = '',
  bodyClassName = '',
  cut = '18px',
  style,
  children,
  ...rest
}) {
  return (
    <Tag className={`watch-card ${className}`} style={{ '--cut': cut, ...style }} {...rest}>
      <div className="watch-card-frame">
        <div className={`watch-card-body ${bodyClassName}`}>{children}</div>
      </div>
    </Tag>
  )
}
