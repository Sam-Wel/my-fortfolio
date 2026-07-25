import React, { useState } from "react";

const BrowseWords = ({ letters, words, loading, onSelectLetter, onSelectWord }) => {
  const [selectedLetter, setSelectedLetter] = useState(null);

  const handleLetterClick = (letter) => {
    setSelectedLetter(letter);
    onSelectLetter(letter);
  };

  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white">
      {letters.length === 0 && !loading ? (
        <p className="text-gray-500 text-sm">No words found for this language yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2 mb-4">
          {letters.map((letter) => (
            <button
              key={letter}
              onClick={() => handleLetterClick(letter)}
              className={`px-3 py-1 rounded-lg border text-lg ${
                selectedLetter === letter
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="text-gray-500 text-sm">Loading...</p>}

      {!loading && selectedLetter && words.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {words.map((word) => (
            <button
              key={word}
              onClick={() => onSelectWord(word)}
              className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-blue-100 text-gray-700"
            >
              {word}
            </button>
          ))}
        </div>
      )}

      {!loading && selectedLetter && words.length === 0 && (
        <p className="text-gray-500 text-sm">No words starting with "{selectedLetter}".</p>
      )}
    </div>
  );
};

export default BrowseWords;
