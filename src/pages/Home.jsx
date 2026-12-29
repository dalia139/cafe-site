// src/pages/Home.jsx
import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next"; 

import Hero from "../components/Hero";
import MenuSection from "../components/MenuSection";
import CustomerReview from "../components/CustomeReviews";
import ContactUs from "../components/ContactUs";
import OurBlogs from "../components/OurBlogs";
import SmartRecommendations from "../components/SmartRecommendations";
import ErrorBoundary from "../components/ErrorBoundary"; 

const Home = () => {
  const { theme } = useTheme();
  const { t } = useTranslation(); 

  const sections = [
    { Component: Hero },
    { Component: SmartRecommendations }, 
    { Component: MenuSection },
    { Component: CustomerReview },
    { Component: ContactUs },
    { Component: OurBlogs },
  ];

  return (
    <div
      className={`pt-16 ${
        theme === "light"
          ? "bg-light-background text-light-text"
          : "bg-dark-background text-dark-text"
      }`}
    >
      {sections.map(({ Component }, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          className="flex flex-col"
        >
          <ErrorBoundary name={Component.displayName || Component.name}>
            <Component theme={theme} t={t} />
          </ErrorBoundary>
        </motion.div>
      ))}
    </div>
  );
};

export default Home;

