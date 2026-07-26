// Shared category → visual identity map.
// Each category gets one accent color, used consistently as the
// "specimen tag" signature across cards, filter chips, and empty states.

export const CATEGORY_STYLES = {
  photo: { label: "Photo", abbr: "PH", color: "#2F6FED" },
  video: { label: "Video", abbr: "VI", color: "#E4572E" },
  music: { label: "Music", abbr: "MU", color: "#8B5CF6" },
  graphics: { label: "Graphics", abbr: "GR", color: "#0EA88B" },
  document: { label: "Document", abbr: "DO", color: "#C0862B" },
};

export const CATEGORY_LIST = Object.keys(CATEGORY_STYLES);

export function getCategoryStyle(category) {
  return (
    CATEGORY_STYLES[category] || { label: category || "Asset", abbr: "—", color: "#6B6B76" }
  );
}