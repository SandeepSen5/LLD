import { useId, useRef, useState } from "react";

// Each <Tabs> owns its own state, so multiple instances stay independent.
// Only the active panel is rendered. useId keeps ARIA ids unique per instance.
function Tabs({ items, defaultValue }) {
  const [active, setActive] = useState(defaultValue ?? items[0]?.value);
  const tabRefs = useRef([]);
  const id = useId();

  const tabId = (value) => `${id}-tab-${value}`;
  const panelId = (value) => `${id}-panel-${value}`;

  // Arrow-key navigation (WAI-ARIA tabs pattern, automatic activation)
  const handleKeyDown = (e) => {
    const index = items.findIndex((item) => item.value === active);
    let next;
    if (e.key === "ArrowRight") next = (index + 1) % items.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else return;

    e.preventDefault();
    setActive(items[next].value);
    tabRefs.current[next]?.focus();
  };

  const activeItem = items.find((item) => item.value === active);

  return (
    <div style={{ marginBottom: 32 }}>
      <div role="tablist" onKeyDown={handleKeyDown} style={{ display: "flex", gap: 4 }}>
        {items.map(({ value, label }, i) => {
          const isActive = value === active;
          return (
            <button
              key={value}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              id={tabId(value)}
              aria-selected={isActive}
              aria-controls={panelId(value)}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(value)}
              style={{
                padding: "8px 16px",
                background: "none",
                border: "none",
                borderBottom: `2px solid ${isActive ? "#2563eb" : "transparent"}`,
                color: isActive ? "#2563eb" : "inherit",
                fontWeight: isActive ? 600 : 400,
                cursor: "pointer",
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          role="tabpanel"
          id={panelId(activeItem.value)}
          aria-labelledby={tabId(activeItem.value)}
          tabIndex={0}
          style={{ padding: "12px 0" }}
        >
          {activeItem.panel}
        </div>
      )}
    </div>
  );
}

const techItems = [
  {
    value: "html",
    label: "HTML",
    panel:
      "The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser.",
  },
  {
    value: "css",
    label: "CSS",
    panel:
      "Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language such as HTML or XML.",
  },
  {
    value: "javascript",
    label: "JavaScript",
    panel:
      "JavaScript, often abbreviated as JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.",
  },
];

export default function TabsPage() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Tabs</h2>
      {/* Two instances: different initial tabs, independent selection */}
      <Tabs items={techItems} />
      <Tabs items={techItems} defaultValue="css" />
    </div>
  );
}
