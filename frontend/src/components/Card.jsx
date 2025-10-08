export function Card({ title, right, children }){
  return (
    <section className="card">
      {(title || right) && (
        <div className="card-header" style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>{title}</div>
          <div>{right}</div>
        </div>
      )}
      <div className="card-body">{children}</div>
    </section>
  )
}
