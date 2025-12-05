import React from "react";

const Overview = ({ store, zones, screens, recommendations }) => {
  const pending = recommendations.filter((r) => r.status === "draft").length;
  const cards = [
    { label: "Total Sales (yesterday)", value: `$${store.sales.toLocaleString()}` },
    { label: "Hotspot Score", value: store.hotspotScore, accent: true },
    { label: "Zones", value: zones.length },
    { label: "Pending Screens", value: pending },
  ];

  const trendIcon = (trend) => (trend === "up" ? "↑" : trend === "down" ? "↓" : "→");

  return (
    <div className="section">
      <div className="section-header">
        <h2>Store Overview – {store.name}</h2>
        <span className="muted">{store.location}</span>
      </div>
      <div className="card-row">
        {cards.map((card) => (
          <div key={card.label} className="card metric">
            <div className="muted">{card.label}</div>
            <div className={`metric-value ${card.accent ? "accent" : ""}`}>{card.value}</div>
          </div>
        ))}
      </div>
      <div className="table">
        <div className="table-head">
          <span>Zone</span>
          <span>Traffic</span>
          <span>Margin</span>
          <span>Hotspot</span>
          <span>Trend</span>
        </div>
        {zones.map((z) => (
          <div key={z.id} className="table-row">
            <span>{z.name}</span>
            <span>{z.trafficScore}</span>
            <span>{z.marginScore}</span>
            <span>{z.hotspotScore}</span>
            <span className={`trend ${z.trend}`}>{trendIcon(z.trend)}</span>
          </div>
        ))}
      </div>
      <div className="muted" style={{ marginTop: "12px" }}>
        {screens.length} screens linked to these zones.
      </div>
    </div>
  );
};

export default Overview;
