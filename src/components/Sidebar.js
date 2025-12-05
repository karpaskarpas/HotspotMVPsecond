import React from "react";

const Sidebar = ({ stores, selectedStoreId, onSelectStore }) => (
  <aside className="sidebar">
    <div className="sidebar-title">Stores</div>
    {stores.map((store) => (
      <button
        key={store.id}
        className={`store-tile ${selectedStoreId === store.id ? "selected" : ""}`}
        onClick={() => onSelectStore(store.id)}
      >
        <div className="store-name">{store.name}</div>
        <div className="store-meta">
          <span className="pill pill-soft">Score {store.hotspotScore}</span>
          {store.pendingRecommendations && <span className="dot dot-warn" title="Pending recs" />}
        </div>
        <div className="store-location">{store.location}</div>
      </button>
    ))}
  </aside>
);

export default Sidebar;
