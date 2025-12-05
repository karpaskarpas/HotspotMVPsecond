import React from "react";

const RulesSettings = ({ settings, setSettings, store }) => {
  const toggleBrand = (brand) => {
    setSettings((prev) => ({
      ...prev,
      excludedBrands: { ...prev.excludedBrands, [brand]: !prev.excludedBrands[brand] },
    }));
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2>Rules & Settings – {store.name}</h2>
      </div>
      <div className="form-group">
        <label>Optimization focus: Traffic vs Margin</label>
        <input
          type="range"
          min="0"
          max="100"
          value={settings.focusBalance}
          onChange={(e) => setSettings((s) => ({ ...s, focusBalance: Number(e.target.value) }))}
        />
        <div className="muted">{settings.focusBalance <= 50 ? "Favoring traffic" : "Favoring margin"}</div>
      </div>
      <div className="form-group">
        <label>Content mix: Local zone vs Cross-sell</label>
        <input
          type="range"
          min="0"
          max="100"
          value={settings.crossSellWeight}
          onChange={(e) => setSettings((s) => ({ ...s, crossSellWeight: Number(e.target.value) }))}
        />
        <div className="muted">Cross-sell weight: {settings.crossSellWeight}%</div>
      </div>
      <div className="form-group">
        <label>Excluded brands</label>
        <div className="checkbox-list">
          {Object.keys(settings.excludedBrands).map((brand) => (
            <label key={brand} className="checkbox">
              <input type="checkbox" checked={settings.excludedBrands[brand]} onChange={() => toggleBrand(brand)} />
              {brand}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RulesSettings;
