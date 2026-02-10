import { createContext, useContext, useEffect, useRef, useState } from "react";
import { portfolioData } from "../data/data.js";
import { sendContactEmail } from "../services/email.js";

const PortfolioContext = createContext(null);

const AllData = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);

  // 🌗 theme state (localStorage se)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  // 🌗 theme apply effect (IMPORTANT FIX)
  useEffect(() => {
    const root = document.documentElement;

    // 🔥 yahi main fix hai
    root.setAttribute("data-theme", theme);

    localStorage.setItem("theme", theme);
  }, [theme]);

  // 🌗 toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // 📩 contact form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    if (!formRef.current) {
      alert("Form not found ❌");
      setLoading(false);
      return;
    }

    try {
      const result = await sendContactEmail(formRef.current);

      if (result.status === 200) {
        formRef.current.reset();
        alert("Message sent successfully ✅");
      } else {
        alert("Message not sent ❌");
      }
    } catch (error) {
      console.error("Email error:", error);
      alert("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        ...portfolioData,
        theme,
        toggleTheme,
        handleSubmit,
        loading,
        setLoading,
        formRef,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
export default AllData;
