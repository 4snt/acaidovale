import '../src/polyfills';
import { useState, useEffect, createContext } from 'react';
import './App.css';
import { useParams, useNavigate } from 'react-router-dom';

export const LanguageContext = createContext<{ language: "en" | "pt" | "es" }>({
  language: "pt"
});

const App = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<"en" | "pt" | "es">("pt");
  const navigate = useNavigate();
  const { lang: urlLang } = useParams();

  useEffect(() => {
    if (urlLang && ["en", "pt", "es"].includes(urlLang)) {
      setLang(urlLang as "en" | "pt" | "es");
      localStorage.setItem("language", urlLang);
    } else {
      navigate(`/${lang}`, { replace: true });
    }
  }, [urlLang, navigate, lang]);

  return (
    <LanguageContext.Provider value={{ language: lang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default App;
