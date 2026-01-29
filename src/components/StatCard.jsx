export default function StatCard({ title, value, subtitle }) {
  return (
    <div className="card statCard">
      <div className="statTitle">{title}</div>
      <div className="statValue">{value}</div>
      {subtitle ? <div className="statSubtitle">{subtitle}</div> : null}
    </div>
  )
}


