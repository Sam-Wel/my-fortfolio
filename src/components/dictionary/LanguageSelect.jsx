import React from "react";

const LanguageSelect = ({ languages, value, onChange }) => (
  <div className="mb-4 w-full max-w-lg">
    <label className="block text-gray-600 mb-2 text-lg">Select Language:</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-400"
    >
      {languages.map((language) => (
        <option key={language.language_code} value={language.language_code}>
          {language.language_name}
        </option>
      ))}
    </select>
  </div>
);

export default LanguageSelect;
