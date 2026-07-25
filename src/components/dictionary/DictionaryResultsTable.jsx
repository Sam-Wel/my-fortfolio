import React from "react";

const DictionaryResultsTable = ({ results, languageMap, children }) => {
  const grouped = Object.entries(
    results.reduce((acc, result) => {
      const lang = languageMap[result.target_language] || result.target_language;
      if (!acc[lang]) acc[lang] = [];
      acc[lang].push(result.translated_word);
      return acc;
    }, {})
  );

  return (
    <div className="p-6 border rounded-lg shadow-xl bg-white">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Results:</h2>
      <table className="table-auto w-full text-left">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="p-2 text-blue-600">Language</th>
            <th className="p-2 text-blue-600">Translations</th>
          </tr>
        </thead>
        <tbody>
          {grouped.map(([language, words], index) => (
            <tr key={index} className="border-b border-gray-100">
              <td className="p-2 font-medium text-gray-700">{language}</td>
              <td className="p-2 text-gray-700">
                {words.join(language === "ኢንግልሽ - English" ? ", " : "፣")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {children}
    </div>
  );
};

export default DictionaryResultsTable;
