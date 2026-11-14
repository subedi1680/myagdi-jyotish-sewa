export function guidanceLink(category, language) {
  const message = language === 'en'
    ? `Namaste, I would like a consultation about ${category}. Please let me know the available appointment times, fees, and details I should prepare. Thank you.`
    : `नमस्ते, म ${category} सम्बन्धी परामर्श लिन चाहन्छु। कृपया उपलब्ध समय, शुल्क र तयार गर्नुपर्ने विवरणबारे जानकारी दिनुहोस्। धन्यवाद।`;
  return 'https://wa.me/9779856000545?text=' + encodeURIComponent(message);
}
