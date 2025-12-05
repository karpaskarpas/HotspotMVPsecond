import React, { useState } from "react";

const Heatmap = ({ store, zones, selectedZone, onSelectZone }) => {
  const [date, setDate] = useState("");

  const heatClass = (score) => {
    if (score >= 80) return "heat hot";
    if (score >= 60) return "heat warm";
    if (score >= 40) return "heat mild";
    return "heat cool";
  };

  const describe = (z) => {
    if (z.trafficScore > 60 && z.marginScore < 40) return "High traffic, low margin";
    if (z.trafficScore < 50 && z.marginScore > 60) return "Low traffic, strong margin";
    if (z.hotspotScore > 75) return "Performing very well";
    if (z.hotspotScore < 45) return "Needs attention";
    return "Stable performance";
  };

  return (
    <div className="section">
      <div className="section-header spaced">
        <div>
          <h2>Zone Heatmap – {store.name}</h2>
          <span className="muted">Pick a date to review performance (demo only)</span>
        </div>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input" />
      </div>
      <div className="heatmap-grid">
        {zones.map((z) => (
          <div key={z.id} className={`zone-tile ${heatClass(z.hotspotScore)}`} onClick={() => onSelectZone(z)}>
            <div className="zone-name">{z.name}</div>
            <div className="zone-score">{z.hotspotScore}</div>
            <div className="muted">Trend: {z.trend}</div>
          </div>
        ))}
      </div>
      {selectedZone && (
        <div className="side-panel">
          <div className="panel-header">
            <div>
              <div className="muted">Selected Zone</div>
              <h3>{selectedZone.name}</h3>
            </div>
            <button className="text-button" onClick={() => onSelectZone(null)}>
              Close
            </button>
          </div>
          <div className="panel-body">
            <div className="panel-stat">
              <span className="muted">Traffic</span>
              <span>{selectedZone.trafficScore}</span>
            </div>
            <div className="panel-stat">
              <span className="muted">Margin</span>
              <span>{selectedZone.marginScore}</span>
            </div>
            <div className="panel-stat">
              <span className="muted">Hotspot</span>
              <span>{selectedZone.hotspotScore}</span>
            </div>
            <div className="panel-note">{describe(selectedZone)}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Heatmap;
