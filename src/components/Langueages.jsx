import React, { useState } from "react";

const Languages = () => {
  // Initial language set to English
  const [language, setLanguage] = useState("English");

  // Languages array with representative flags
  const languages = [
    { lang: "English", flag: "🇬🇧" },
    { lang: "Mandarin Chinese", flag: "🇨🇳" },
    { lang: "Hindi", flag: "🇮🇳" },
    { lang: "Spanish", flag: "🇪🇸" },
    { lang: "French", flag: "🇫🇷" },
    { lang: "Arabic", flag: "🇸🇦" },
    { lang: "Bengali", flag: "🇧🇩" },
    { lang: "Russian", flag: "🇷🇺" },
    { lang: "Portuguese", flag: "🇵🇹" },
    { lang: "Indonesian", flag: "🇮🇩" },
    { lang: "Urdu", flag: "🇵🇰" },
    { lang: "German", flag: "🇩🇪" },
    { lang: "Japanese", flag: "🇯🇵" },
    { lang: "Swahili", flag: "🇰🇪" },
    { lang: "Marathi", flag: "🇮🇳" },
    { lang: "Telugu", flag: "🇮🇳" },
    { lang: "Turkish", flag: "🇹🇷" },
    { lang: "Tamil", flag: "🇮🇳" },
    { lang: "Vietnamese", flag: "🇻🇳" },
    { lang: "Korean", flag: "🇰🇷" }
    // Aur languages add kar sakte ho
  ];

  // Find selected language object to show flag
  const selectedLang = languages.find((item) => item.lang === language);

  return (
    <>
      <select
        className="focus:outline-none shadow-none border-l-2 border-gray-200 w-[100%] p-2 mt-2 rounded hover:border-gray-500"
        id="languageSelect"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        {languages.map((item, index) => (
          <option key={index} value={item.lang}>
            {item.flag} {item.lang}
          </option>
        ))}
      </select>
    </>
  );
};

export default Languages;
