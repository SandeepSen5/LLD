import { useEffect, useState } from "react";

const FRUITS = [
  "Apple", "Apricot", "Avocado", "Banana", "Blackberry", "Blueberry", "Cherry",
  "Coconut", "Grape", "Guava", "Kiwi", "Lemon", "Mango", "Orange", "Papaya",
  "Peach", "Pear", "Pineapple", "Strawberry", "Watermelon",
];

// Fake API: returns matching items after 300ms
function fetchSuggestions(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(FRUITS.filter((f) => f.toLowerCase().includes(query.toLowerCase())));
    }, 300);
  });
}

export default function AutocompletePage() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1); // highlighted item for arrow keys
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    let ignore = false; // drop responses for old queries
    // Debounce: only call the API 300ms after the user stops typing
    const timer = setTimeout(async () => {
      const result = await fetchSuggestions(query.trim());
      if (ignore) return;
      setSuggestions(result);
      setActiveIndex(-1);
    }, 300);
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [query]);

  const select = (item) => {
    setQuery(item);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      select(suggestions[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showList = open && query.trim() && suggestions.length > 0;

  return (
    <div style={{ padding: 20, width: 300 }}>
      <h2>Autocomplete</h2>

      <input
        style={{ width: "100%", padding: 8 }}
        placeholder="Search fruits"
        role="combobox"
        aria-expanded={Boolean(showList)}
        aria-controls="suggestions"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => setOpen(false)}
      />

      {showList && (
        <ul
          id="suggestions"
          role="listbox"
          style={{ listStyle: "none", margin: 0, padding: 0, border: "1px solid #ccc" }}
        >
          {suggestions.map((item, i) => (
            <li
              key={item}
              role="option"
              aria-selected={i === activeIndex}
              // mousedown fires before the input's blur, so the click isn't lost
              onMouseDown={() => select(item)}
              onMouseEnter={() => setActiveIndex(i)}
              style={{
                padding: 8,
                cursor: "pointer",
                background: i === activeIndex ? "#e5edff" : "white",
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
