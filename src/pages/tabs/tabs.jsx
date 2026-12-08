import { useState } from "react";

// State lives inside each Tabs, so every instance is independent.
function Tabs({ items, defaultValue }) {
  const [active, setActive] = useState(defaultValue ?? items[0].value);

  // Left/Right arrows move to the previous/next tab (wrapping around)
  const handleKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const index = items.findIndex((item) => item.value === active);
    const step = e.key === "ArrowRight" ? 1 : -1;
    const next = (index + step + items.length) % items.length;
    setActive(items[next].value);
    e.currentTarget.children[next].focus(); // the tab buttons are the tablist's children
  };

  return (
    <div style={{ marginBottom: 24 }}>
      <div role="tablist" onKeyDown={handleKeyDown}>
        {items.map((item) => {
          const isActive = item.value === active;
          return (
            <button
              key={item.value}
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1} // only the active tab is in the Tab order
              onClick={() => setActive(item.value)}
              style={{ color: isActive ? "blue" : "black" }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Only the active panel is rendered */}
      {items.map((item) =>
        item.value === active ? (
          <p key={item.value} role="tabpanel">
            {item.panel}
          </p>
        ) : null
      )}
    </div>
  );
}

const items = [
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
      <Tabs items={items} />
    </div>
  );
}
