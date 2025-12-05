import React, { useMemo, useState } from "react";
import { stores, zones, screens, products, initialRecommendations } from "./data";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Overview from "./components/Overview";
import Heatmap from "./components/Heatmap";
import Recommendations from "./components/Recommendations";
import RulesSettings from "./components/RulesSettings";

const tabs = ["Overview", "Heatmap", "Today’s Recommendations", "Rules & Settings"];

const App = () => {
  const [selectedStoreId, setSelectedStoreId] = useState(stores[0].id);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [recs, setRecs] = useState(initialRecommendations);
  const [selectedZone, setSelectedZone] = useState(null);
  const [settings, setSettings] = useState({
    focusBalance: 55,
    crossSellWeight: 60,
    excludedBrands: { "Brand A": false, "Brand B": true, "Brand C": false },
  });

  const currentStore = stores.find((s) => s.id === selectedStoreId);
  const storeZones = useMemo(() => zones.filter((z) => z.storeId === selectedStoreId), [selectedStoreId]);
  const storeScreens = useMemo(() => screens.filter((s) => s.storeId === selectedStoreId), [selectedStoreId]);
  const storeRecs = useMemo(
    () => recs.filter((r) => storeScreens.some((s) => s.id === r.screenId)),
    [recs, storeScreens]
  );

  const pendingCount = storeRecs.filter((r) => r.status === "draft").length;

  const updateRecStatus = (id, status) => {
    setRecs((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const removeRec = (id) => setRecs((prev) => prev.filter((r) => r.id !== id));

  const reorderItem = (recId, index, direction) => {
    setRecs((prev) =>
      prev.map((r) => {
        if (r.id !== recId) return r;
        const items = [...r.items];
        const swap = direction === "up" ? index - 1 : index + 1;
        if (swap < 0 || swap >= items.length) return r;
        [items[index], items[swap]] = [items[swap], items[index]];
        return { ...r, items };
      })
    );
  };

  const removeItem = (recId, index) => {
    setRecs((prev) =>
      prev.map((r) => (r.id === recId ? { ...r, items: r.items.filter((_, i) => i !== index) } : r))
    );
  };

  const addItem = (recId, productId) => {
    setRecs((prev) =>
      prev.map((r) =>
        r.id === recId ? { ...r, items: [...r.items, { productId, reason: "Manual add" }] } : r
      )
    );
  };

  const approveAllAndExport = () => {
    const updated = recs.map((r) =>
      storeScreens.some((s) => s.id === r.screenId) ? { ...r, status: "exported" } : r
    );
    setRecs(updated);
    const csvLines = ["screen,product,reason,status"];
    updated
      .filter((r) => storeScreens.some((s) => s.id === r.screenId))
      .forEach((r) => {
        r.items.forEach((item) => {
          const product = products.find((p) => p.id === item.productId);
          csvLines.push(`${r.screenId},"${product?.name}","${item.reason}",${r.status}`);
        });
      });
    console.log(csvLines.join("\n"));
    alert("Exported schedules as CSV!");
  };

  const activeContent = () => {
    switch (activeTab) {
      case "Overview":
        return (
          <Overview
            store={currentStore}
            zones={storeZones}
            screens={storeScreens}
            recommendations={storeRecs}
          />
        );
      case "Heatmap":
        return (
          <Heatmap
            store={currentStore}
            zones={storeZones}
            selectedZone={selectedZone}
            onSelectZone={setSelectedZone}
          />
        );
      case "Today’s Recommendations":
        return (
          <Recommendations
            store={currentStore}
            zones={storeZones}
            screens={storeScreens}
            recommendations={storeRecs}
            products={products}
            pendingCount={pendingCount}
            onApprove={updateRecStatus}
            onReject={removeRec}
            onReorder={reorderItem}
            onRemoveItem={removeItem}
            onAddItem={addItem}
            onApproveAll={approveAllAndExport}
            settings={settings}
          />
        );
      case "Rules & Settings":
        return <RulesSettings settings={settings} setSettings={setSettings} store={currentStore} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <Header />
      <div className="layout">
        <Sidebar
          stores={stores}
          selectedStoreId={selectedStoreId}
          onSelectStore={(id) => {
            setSelectedStoreId(id);
            setSelectedZone(null);
          }}
        />
        <main className="main">
          <div className="tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="content-card">{activeContent()}</div>
        </main>
      </div>
    </div>
  );
};

export default App;
