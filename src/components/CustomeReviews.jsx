import { useTheme } from '../context/ThemeContext';

const CustomerReview = () => {
  const { theme } = useTheme();
  const reviewTexts = [
    "A warm cup and a quiet moment make a nice break.",
    "A sweet treat can brighten an ordinary afternoon.",
    "Coffee is even better when you take time to enjoy it.",
  ];

  return (
    <section className={`py-16 px-6 transition-colors duration-300 ${theme === "dark" ? "bg-dark-background" : "bg-light-background"}`}>
      <div className="container mx-auto">
        <h2 className={`text-3xl font-bold text-center mb-12 ${theme === "dark" ? "text-dark-text" : "text-light-text"}`}>CUSTOMER'S 
          
          <span className={theme === "dark" ? "text-dark-primary" : "text-light-primary"}> REVIEW</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1,2,3].map((item) => (
            <div key={item} className={`p-6 rounded-lg shadow-lg transition-colors duration-300 ${theme === "dark" ? "bg-dark-surface text-light-surface" : "bg-dark-text text-light-heading"}`}>
              {reviewTexts.map((review, index) => (
                <p key={index} className={index < reviewTexts.length - 1 ? "mb-4" : ""}>{review}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReview;
