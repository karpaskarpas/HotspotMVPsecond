import React, { useState } from "react";

const badgeClass = (status) => {
  if (status === "draft") return "pill warn";
  if (status === "approved") return "pill success";
  if (status === "exported") return "pill neutral";
  return "pill";
};

const Recommendations = ({
  store,
  zones,
  screens,
  recommendations,
  products,
  pendingCount,
  onApprove,
  onReject,
  onReorder,
  onRemoveItem,
  onAddItem,
  onApproveAll,
  settings,
}) => {
  const [editingId, setEditingId] = useState(null);
  const [addSelect, setAddSelect] = useState({});

  const zoneName = (zoneId) => zones.find((z) => z.id === zoneId)?.name || "Zone";
  const productName = (id) => products.find((p) => p.id === id)?.name || "Unknown";

  const summaryText = `Focus: ${settings.focusBalance}% toward margin | Cross-sell weight: ${settings.crossSellWeight}%`;

  return (
    <div className="section">
      <div className="section-header spaced">
        <div>
          <h2>Today’s Recommendations – {store.name}</h2>
          <div className="muted">{summaryText}</div>
        </div>
        <button className="btn primary" onClick={onApproveAll}>
          Approve all & Export
        </button>
      </div>
      <div className="muted" style={{ marginBottom: "12px" }}>
        {pendingCount} screens have draft recommendations.
      </div>
      <div className="card-column">
        {screens.map((screen) => {
          const rec = recommendations.find((r) => r.screenId === screen.id);
          if (!rec) return null;
          return (
            <div key={rec.id} className="card rec-card">
              <div className="rec-header">
                <div>
                  <div className="muted">Screen</div>
                  <div className="rec-title">{screen.name}</div>
                  <div className="muted">{zoneName(screen.zoneId)}</div>
                </div>
                <div className="rec-actions">
                  <span className={badgeClass(rec.status)}>{rec.status}</span>
                  <button className="btn ghost" onClick={() => onApprove(rec.id, "approved")}>
                    Approve
                  </button>
                  <button className="btn ghost" onClick={() => onReject(rec.id)}>
                    Reject
                  </button>
                  <button className="btn ghost" onClick={() => setEditingId(editingId === rec.id ? null : rec.id)}>
                    {editingId === rec.id ? "Close Edit" : "Edit"}
                  </button>
                </div>
              </div>
              <div className="rec-items">
                {rec.items.map((item, idx) => (
                  <div key={`${item.productId}-${idx}`} className="rec-item">
                    <div>
                      <div>{productName(item.productId)}</div>
                      <div className="muted">{item.reason}</div>
                    </div>
                    {editingId === rec.id && (
                      <div className="edit-controls">
                        <button className="icon-btn" onClick={() => onReorder(rec.id, idx, "up")}>
                          ↑
                        </button>
                        <button className="icon-btn" onClick={() => onReorder(rec.id, idx, "down")}>
                          ↓
                        </button>
                        <button className="icon-btn danger" onClick={() => onRemoveItem(rec.id, idx)}>
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {editingId === rec.id && (
                  <div className="edit-add">
                    <select
                      value={addSelect[rec.id] || ""}
                      onChange={(e) => setAddSelect({ ...addSelect, [rec.id]: Number(e.target.value) })}
                    >
                      <option value="">Add product...</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.marginLevel})
                        </option>
                      ))}
                    </select>
                    <button
                      className="btn small"
                      onClick={() => {
                        const pid = addSelect[rec.id];
                        if (pid) onAddItem(rec.id, pid);
                      }}
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
              <div className="muted rec-foot">
                This screen sits in a {zoneName(screen.zoneId)} zone (score {zones.find((z) => z.id === screen.zoneId)?.hotspotScore || "--"}).
                Balancing hot and cold zones to pull traffic where needed.
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Recommendations;
