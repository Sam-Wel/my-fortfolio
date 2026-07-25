import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { useDictionarySearch } from "../../hooks/useDictionarySearch";
import { useRecentSearches } from "../../hooks/useRecentSearches";
import LanguageSelect from "./LanguageSelect";
import WordSearchInput from "./WordSearchInput";
import DictionaryResultsTable from "./DictionaryResultsTable";
import BrowseWords from "./BrowseWords";

function Dictionary() {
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
    loading,
    error,
    handleSearch,
    browseLetters,
    browseWords,
    browseLoading,
    loadBrowseLetters,
    loadBrowseWords,
  } = useDictionarySearch();
  const { recentSearches, addRecentSearch } = useRecentSearches();
  const [browseOpen, setBrowseOpen] = useState(false);

  const runSearch = async (searchQuery, searchLanguage) => {
    const result = await handleSearch(searchQuery, searchLanguage);
    if (result) {
      addRecentSearch(
        result.query,
        result.language,
        languageMap[result.language] || result.language
      );
    }
  };

  const toggleBrowse = () => {
    const next = !browseOpen;
    setBrowseOpen(next);
    if (next) loadBrowseLetters();
  };

  return (
    <div className="flex w-full min-h-screen flex-col items-center bg-gradient-to-b from-gray-100 to-gray-200 p-4 pt-24">
      <Helmet>
        <title>Samuel Fessehaye | Geez Dictionary | Tigrigna | Amharic | ግእዝ | ትግርኛ | አምሓርኛ| ቅኔ| መጽሐፈግስ| ወስዋስው</title>
        <meta
          name="description"
          content="Search Ge'ez, Tigrinya, and Amharic words with translations. Find words like ግስ, ስዋስው, ቅኔ and more in this dictionary."
        />
        <meta
          name="keywords"
          content="Geez dictionary, Tigrigna dictionary, Amharic dictionary, ግእዝ, ትግርኛ, አምሓርኛ, ግስ, ስዋስው, ቅኔ, መጽሐፈግስ"
        />
        <meta name="author" content="Samuel Fessehaye Geez Dictionary " />
        <link rel="canonical" href="https://yourwebsite.com/dictionary" />
      </Helmet>
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Dictionary</h1>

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
        onSubmit={() => runSearch()}
      />

      <button
        onClick={() => runSearch()}
        className="mt-4 w-full max-w-lg bg-blue-600 text-white py-3 rounded-lg shadow-lg hover:bg-blue-700"
      >
        Search
      </button>

      <button
        onClick={toggleBrowse}
        className="mt-2 w-full max-w-lg text-blue-600 py-2 rounded-lg hover:underline"
      >
        {browseOpen ? "Hide Browse A-Z" : "Browse A-Z"}
      </button>

      {browseOpen && (
        <div className="w-full max-w-lg mt-2">
          <BrowseWords
            letters={browseLetters}
            words={browseWords}
            loading={browseLoading}
            onSelectLetter={loadBrowseWords}
            onSelectWord={(word) => runSearch(word, selectedLanguage)}
          />
        </div>
      )}

      {recentSearches.length > 0 && (
        <div className="w-full max-w-lg mt-4">
          <p className="text-sm text-gray-500 mb-1">Recent searches:</p>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((item, index) => (
              <button
                key={`${item.language}-${item.query}-${index}`}
                onClick={() => runSearch(item.query, item.language)}
                className="px-3 py-1 rounded-full bg-white border text-sm text-gray-700 hover:bg-gray-100"
              >
                {item.query}{" "}
                <span className="text-gray-400">({item.languageLabel})</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && <p className="text-gray-500 mt-4">Loading...</p>}
      {error && <p className="text-red-500 mt-4">{error}</p>}

      <div className="mt-8 w-full max-w-3xl">
        {results.length > 0 ? (
          <DictionaryResultsTable results={results} languageMap={languageMap} />
        ) : (
          !loading && query.trim() && (
            <p className="text-gray-500 mt-4">No results found.</p>
          )
        )}
      </div>

      {sewasewExamples.length > 0 && (
        <div className="mt-8 w-full max-w-3xl">
          <div className="p-6 border rounded-lg shadow-xl bg-white">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Sewasew:</h2>
            <ul className="list-disc pl-6">
              {sewasewExamples.map((example) => (
                <li key={example.sewasew_id} className="text-gray-700 mb-2">
                  {example.sewasew_text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dictionary;
