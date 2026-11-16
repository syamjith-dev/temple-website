import { useLanguage } from "../Context/LanguageContext";

const LanguageSelector = () => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="flex items-center rounded-full border border-[#A67C32]/40 bg-[#F6F1E7]/90 p-1">
      <button
        onClick={() => changeLanguage("ml")}
        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
          language === "ml"
            ? "bg-[#302417] text-[#F5EBDD]"
            : "text-[#5B4A38] hover:text-[#A67C32]"
        }`}
      >
        മലയാളം
      </button>

      <button
        onClick={() => changeLanguage("en")}
        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
          language === "en"
            ? "bg-[#302417] text-[#F5EBDD]"
            : "text-[#5B4A38] hover:text-[#A67C32]"
        }`}
      >
        English
      </button>
    </div>
  );
};

export default LanguageSelector;