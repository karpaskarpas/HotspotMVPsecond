export const stores = [
  { id: 1, name: "Downtown Market", location: "Seattle, WA", sales: 245000, hotspotScore: 82, pendingRecommendations: true },
  { id: 2, name: "Lakeside Super", location: "Bellevue, WA", sales: 198400, hotspotScore: 68, pendingRecommendations: true },
  { id: 3, name: "Hilltop Fresh", location: "Tacoma, WA", sales: 164300, hotspotScore: 74, pendingRecommendations: false },
  { id: 4, name: "Harbor Grocer", location: "Everett, WA", sales: 152750, hotspotScore: 60, pendingRecommendations: true },
];

export const zones = [
  { id: 1, storeId: 1, name: "Entrance", trafficScore: 88, marginScore: 55, hotspotScore: 78, trend: "up" },
  { id: 2, storeId: 1, name: "Bread & Bakery", trafficScore: 72, marginScore: 68, hotspotScore: 82, trend: "flat" },
  { id: 3, storeId: 1, name: "Dairy Wall", trafficScore: 54, marginScore: 40, hotspotScore: 52, trend: "down" },
  { id: 4, storeId: 1, name: "Produce", trafficScore: 91, marginScore: 63, hotspotScore: 84, trend: "up" },
  { id: 5, storeId: 2, name: "Entrance", trafficScore: 77, marginScore: 45, hotspotScore: 65, trend: "flat" },
  { id: 6, storeId: 2, name: "Frozen", trafficScore: 48, marginScore: 52, hotspotScore: 51, trend: "down" },
  { id: 7, storeId: 2, name: "Snacks", trafficScore: 71, marginScore: 60, hotspotScore: 69, trend: "up" },
  { id: 8, storeId: 2, name: "Produce", trafficScore: 80, marginScore: 57, hotspotScore: 72, trend: "flat" },
  { id: 9, storeId: 3, name: "Entrance", trafficScore: 68, marginScore: 58, hotspotScore: 64, trend: "flat" },
  { id: 10, storeId: 3, name: "Cereal", trafficScore: 55, marginScore: 44, hotspotScore: 51, trend: "down" },
  { id: 11, storeId: 3, name: "Deli", trafficScore: 83, marginScore: 70, hotspotScore: 79, trend: "up" },
  { id: 12, storeId: 4, name: "Entrance", trafficScore: 60, marginScore: 50, hotspotScore: 56, trend: "flat" },
  { id: 13, storeId: 4, name: "Bakery", trafficScore: 66, marginScore: 48, hotspotScore: 58, trend: "down" },
  { id: 14, storeId: 4, name: "Produce", trafficScore: 74, marginScore: 55, hotspotScore: 68, trend: "up" },
];

export const screens = [
  { id: 1, storeId: 1, zoneId: 1, name: "Entrance Screen 1" },
  { id: 2, storeId: 1, zoneId: 2, name: "Bakery Endcap" },
  { id: 3, storeId: 1, zoneId: 3, name: "Dairy Wall Screen" },
  { id: 4, storeId: 2, zoneId: 5, name: "Entrance Screen 2" },
  { id: 5, storeId: 2, zoneId: 6, name: "Frozen Center" },
  { id: 6, storeId: 3, zoneId: 11, name: "Deli Counter Screen" },
  { id: 7, storeId: 4, zoneId: 14, name: "Produce Feature" },
];

export const products = [
  { id: 1, name: "Sourdough Loaf", category: "Bakery", marginLevel: "high" },
  { id: 2, name: "Organic Milk", category: "Dairy", marginLevel: "medium" },
  { id: 3, name: "Sparkling Water 12pk", category: "Beverage", marginLevel: "high" },
  { id: 4, name: "Gala Apples", category: "Produce", marginLevel: "medium" },
  { id: 5, name: "Cheddar Block", category: "Dairy", marginLevel: "high" },
  { id: 6, name: "Granola Bars", category: "Snacks", marginLevel: "low" },
  { id: 7, name: "Frozen Pizza", category: "Frozen", marginLevel: "medium" },
];

export const initialRecommendations = [
  {
    id: 1,
    screenId: 1,
    status: "draft",
    items: [
      { productId: 3, reason: "High margin, low volume" },
      { productId: 2, reason: "Cross-sell from cold DAIRY zone" },
    ],
  },
  {
    id: 2,
    screenId: 2,
    status: "draft",
    items: [
      { productId: 1, reason: "Hot zone hero item" },
      { productId: 4, reason: "Balance fresh perception" },
    ],
  },
  {
    id: 3,
    screenId: 3,
    status: "approved",
    items: [
      { productId: 5, reason: "Drive premium trade-up" },
      { productId: 6, reason: "Value anchor to compare" },
    ],
  },
  {
    id: 4,
    screenId: 4,
    status: "draft",
    items: [
      { productId: 7, reason: "Recover frozen traffic" },
      { productId: 3, reason: "Attach beverage upsell" },
    ],
  },
  {
    id: 5,
    screenId: 5,
    status: "draft",
    items: [
      { productId: 7, reason: "High velocity, medium margin" },
      { productId: 6, reason: "Snack attachment opportunity" },
    ],
  },
  {
    id: 6,
    screenId: 6,
    status: "exported",
    items: [{ productId: 5, reason: "Local deli tie-in" }],
  },
  {
    id: 7,
    screenId: 7,
    status: "draft",
    items: [
      { productId: 4, reason: "Highlight fresh" },
      { productId: 3, reason: "Attach beverage upsell" },
    ],
  },
];
