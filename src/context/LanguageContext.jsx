import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem("mertaah-lang") || "ar"; // Default to Arabic as requested
    });

    useEffect(() => {
        localStorage.setItem("mertaah-lang", language);
        // Update HTML document direction and language
        document.documentElement.lang = language;
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === "ar" ? "en" : "ar"));
    };

    const t = (key, translations) => {
        if (!translations) return key;
        return translations[language]?.[key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
