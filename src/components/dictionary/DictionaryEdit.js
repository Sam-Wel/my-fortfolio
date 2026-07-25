import React, { useRef, useEffect } from "react";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../util/supabaseClient";
import { useDictionarySearch } from "../../hooks/useDictionarySearch";
import LanguageSelect from "./LanguageSelect";
import WordSearchInput from "./WordSearchInput";
import DictionaryResultsTable from "./DictionaryResultsTable";

const SEWASEW_SAVE_DEBOUNCE_MS = 600;

function DictionaryEdit() {
  const {
    query,
    onQueryChange,
    selectedLanguage,
    setSelectedLanguage,
    languages,
    languageMap,
    results,
    suggestions,
    selectSuggestion,
    sewasewExamples,
    setSewasewExamples,
    loading,
    error,
    setError,
    handleSearch,
  } = useDictionarySearch();
  const navigate = useNavigate();

  // Per-item debounce timers so editing one Sewasew example doesn't cancel
  // a pending save on another, and DB writes don't fire on every keystroke.
  const saveTimers = useRef({});
  useEffect(() => {
    const timers = saveTimers.current;
    return () => {
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  const handleEditSewasew = (id, newText) => {
    setSewasewExamples((prev) =>
      prev.map((example) =>
        example.sewasew_id === id ? { ...example, sewasew_text: newText } : example
      )
    );

    if (saveTimers.current[id]) clearTimeout(saveTimers.current[id]);
    saveTimers.current[id] = setTimeout(async () => {
      try {
        const { error } = await supabase
          .from("sewasew")
          .update({ sewasew_text: newText })
          .eq("sewasew_id", id);

        if (error) {
          console.error("Error updating Sewasew example:", error);
        }
      } catch (err) {
        console.error("Unexpected error updating Sewasew example:", err);
      }
    }, SEWASEW_SAVE_DEBOUNCE_MS);
  };

  const handleEditClick = () => {
    if (results.length > 0) {
      navigate(`/update-word/${results[0].word_id}`, {
        state: { wordId: results[0].word_id },
      });
    } else {
      setError("No results to edit.");
    }
  };

  return (
    <div className="flex h-screen w-full min-h-screen flex-col items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200 p-4 pt-24">
      <Helmet>
        <title>Edit Dictionary | Ge'ez | Tigrigna | Amharic</title>
        <meta
          name="description"
          content="Edit dictionary entries for Ge'ez, Tigrinya, and Amharic words."
        />
        <link rel="canonical" href="https://yourwebsite.com/dictionary/edit" />
      </Helmet>
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Edit Dictionary</h1>

      <LanguageSelect
        languages={languages}
        value={selectedLanguage}
        onChange={setSelectedLanguage}
      />

      <WordSearchInput
        query={query}
        onChange={onQueryChange}
        suggestions={suggestions}
        onSuggestionClick={selectSuggestion}
        onSubmit={handleSearch}
      />

      <button
        onClick={() => handleSearch()}
        className="mt-4 w-full max-w-lg bg-blue-600 text-white py-3 rounded-lg shadow-lg hover:bg-blue-700"
      >
        Search
      </button>

      {loading && <p className="text-gray-500 mt-4">Loading...</p>}
      {error && <p className="text-red-500 mt-4">{error}</p>}

      <div className="mt-8 w-full max-w-3xl">
        {results.length > 0 ? (
          <DictionaryResultsTable results={results} languageMap={languageMap}>
            <button
              onClick={handleEditClick}
              className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg shadow-lg hover:bg-blue-700"
            >
              Edit Result
            </button>
          </DictionaryResultsTable>
        ) : (
          !loading && query.trim() && (
            <p className="text-gray-500 mt-4">No results found.</p>
          )
        )}

        {sewasewExamples.length > 0 && (
          <div className="mt-8 w-full max-w-3xl">
            <div className="p-6 border rounded-lg shadow-xl bg-white">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Sewasew Examples:</h2>
              {sewasewExamples.map((example) => (
                <div key={example.sewasew_id} className="flex items-center mb-4">
                  <input
                    type="text"
                    value={example.sewasew_text}
                    onChange={(e) =>
                      handleEditSewasew(example.sewasew_id, e.target.value)
                    }
                    className="flex-grow p-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-400"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DictionaryEdit;
