import React, { useState, useRef, useEffect } from "react";
import { FaSearch } from "react-icons/fa";

const WordSearchInput = ({ query, onChange, suggestions, onSuggestionClick, onSubmit }) => {
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [dismissed, setDismissed] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setHighlightIndex(-1);
    setDismissed(false);
  }, [suggestions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setDismissed(true);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showSuggestions = suggestions.length > 0 && !dismissed;

  const handleKeyDown = (e) => {
    if (!showSuggestions) {
      if (e.key === "Enter" && onSubmit) onSubmit();
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightIndex >= 0) {
        onSuggestionClick(suggestions[highlightIndex]);
      } else if (onSubmit) {
        onSubmit();
      }
    } else if (e.key === "Escape") {
      setDismissed(true);
    }
  };

  return (
    <div className="w-full max-w-lg" ref={containerRef}>
      <div className="flex items-center border rounded-lg shadow-sm w-full relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setDismissed(false);
            onChange(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Enter a word to search..."
          className="w-full p-4 pl-12 text-lg rounded-lg focus:outline-none focus:ring focus:border-blue-400"
        />
        <FaSearch className="absolute left-4 text-blue-500 text-xl" />
      </div>
      {showSuggestions && (
        <ul className="absolute bg-white border rounded-lg shadow-lg mt-2 w-full max-w-lg z-10">
          {suggestions.map((suggestion, index) => (
            <li
              key={index}
              className={`p-2 cursor-pointer ${
                index === highlightIndex ? "bg-blue-100" : "hover:bg-gray-100"
              }`}
              onMouseEnter={() => setHighlightIndex(index)}
              onClick={() => onSuggestionClick(suggestion)}
            >
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WordSearchInput;
