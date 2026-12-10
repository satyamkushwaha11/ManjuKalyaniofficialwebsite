import React, { createContext, useContext, useState } from 'react';

export type Language = 'hi' | 'en' | 'sa' | 'gu' | 'mr' | 'bn' | 'ta' | 'te' | 'kn' | 'ml';

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

export const translations: Translations = {
  nav_home: { hi: 'मुख्य पृष्ठ', en: 'Home', sa: 'मुख्यपृष्ठम्', gu: 'મુખ્ય પૃષ્ઠ', mr: 'मुख्य पृष्ठ', bn: 'মূল পাতা', ta: 'முகப்பு', te: 'హోమ్', kn: 'ಮುಖಪುಟ', ml: 'ഹോം' },
  nav_about: { hi: 'परिचय', en: 'About', sa: 'परिचयः', gu: 'પરિચય', mr: 'परिचय', bn: 'পরিচয়', ta: 'பற்றி', te: 'గురించి', kn: 'ಬಗ್ಗೆ', ml: 'കുറിച്ച്' },
  nav_events: { hi: 'कार्यक्रम', en: 'Events', sa: 'कार्यक्रमाः', gu: 'કાર્યક્રમો', mr: 'कार्यक्रम', bn: 'অনুষ্ঠান', ta: 'நிகழ்ச்சிகள்', te: 'కార్యక్రమాలు', kn: 'ಕಾರ್ಯಕ್ರಮಗಳು', ml: 'പരിപാടികൾ' },
  nav_katha: { hi: 'कथा', en: 'Katha', sa: 'कथा', gu: 'કથા', mr: 'कथा', bn: 'কথা', ta: 'கதை', te: 'కథ', kn: 'ಕಥೆ', ml: 'കഥ' },
  nav_gallery: { hi: 'गैलरी', en: 'Gallery', sa: 'चित्रशाला', gu: 'ગેલેરી', mr: 'गॅलरी', bn: 'গ্যালারি', ta: 'கேலரி', te: 'గ్యాలరీ', kn: 'ಗ್ಯಾಲರಿ', ml: 'ഗാലറി' },
  nav_contact: { hi: 'संपर्क', en: 'Contact', sa: 'संपर्कः', gu: 'સંપર્ક', mr: 'संपर्क', bn: 'যোগাযোগ', ta: 'தொடர்பு', te: 'సంప్రదించండి', kn: 'ಸಂಪರ್ಕಿಸಿ', ml: 'ബന്ധപ്പെടുക' },
  hero_subtitle: { hi: 'दिव्य कथावाचिका एवं आध्यात्मिक मार्गदर्शिका', en: 'Divine Storyteller & Spiritual Guide', sa: 'दिव्यकथावाचिका आध्यात्मिकमार्गदर्शिका च', gu: 'દિવ્ય કથાવાચિકા અને આધ્યાત્મિક માર્ગદર્શિકા', mr: 'दिव्य कथावाचिका आणि आध्यात्मिक मार्गदर्शिका', bn: 'দিব্য কথা বাচিকা এবং আধ্যাত্মিক নির্দেশিকা', ta: 'தெய்வீக கதைசொல்லி மற்றும் ஆன்மீக வழிகாட்டி', te: 'దైవిక కథావాచిక మరియు ఆధ్యాత్మిక మార్గదర్శిని', kn: 'ದೈವಿಕ ಕಥಾವಾಚಕಿ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶಕಿ', ml: 'ദിവ്യ കഥാവാചികയും ആത്മീയ വഴികാട്ടിയും' },
  hero_title_1: { hi: 'मंजू', en: 'Manju', sa: 'मञ्जु', gu: 'મંજુ', mr: 'मंजू', bn: 'মঞ্জু', ta: 'மஞ்சு', te: 'మంజు', kn: 'ಮಂಜು', ml: 'മഞ്ജു' },
  hero_title_2: { hi: 'कल्याणी', en: 'Kalyani', sa: 'कल्याणी', gu: 'કલ્યાણી', mr: 'कल्याणी', bn: 'কল্যাণী', ta: 'கல்யாணி', te: 'కళ్యాణి', kn: 'ಕಲ್ಯಾಣಿ', ml: 'കല്യാണി' },
  hero_desc: { hi: 'मंजू कल्याणी की मधुर वाणी के माध्यम से श्रीमद्भागवत कथा और राम कथा के दिव्य रस का अनुभव करें।', en: 'Experience the divine essence of Shrimad Bhagwat Katha and Ram Katha through the soul-stirring voice of Manju Kalyani.', sa: 'मञ्जुकल्याण्याः मधुरवाण्या श्रीमद्भागवतकथायाः रामकथायाः च दिव्यरसं अनुभवन्तु।', gu: 'મંજુ કલ્યાણીની મધુર વાણી દ્વારા શ્રીમદ ભાગવત કથા અને રામ કથાના દિવ્ય રસનો અનુભવ કરો.', mr: 'मंजू कल्याणी यांच्या मधुर वाणीतून श्रीमद्भागवत कथा आणि राम कथेच्या दिव्य रसाचा अनुभव घ्या.', bn: 'মঞ্জু কল্যাণীর মধুর কণ্ঠের মাধ্যমে শ্রীমদ্ভাগবত কথা এবং রাম কথার দিব্য রসের অভিজ্ঞতা নিন।', ta: 'மஞ்சு கல்யாணியின் இனிமையான குரல் மூலம் ஸ்ரீமத் பாகவத கதை மற்றும் ராம கதையின் தெய்வீக சாரத்தை அனுபவியுங்கள்.', te: 'మంజు కళ్యాణి మధుర వాణి ద్వారా శ్రీమద్ భాగవత కథ మరియు రామ కథల దైవిక సారాన్ని అనుభవించండి.', kn: 'ಮಂಜು ಕಲ್ಯಾಣಿಯವರ ಮಧುರ ವಾಣಿಯ ಮೂಲಕ ಶ್ರೀಮದ್ ಭಾಗವತ ಕಥೆ ಮತ್ತು ರಾಮ ಕಥೆಯ ದೈವಿಕ ಸಾರವನ್ನು ಅನುಭವಿಸಿ.', ml: 'മഞ്ജു കല്യാണിയുടെ മധുരമായ ശബ്ദത്തിലൂടെ ശ്രീമദ് ഭാഗവത കഥയുടെയും രാമകഥയുടെയും ദിവ്യമായ അനുഭവം നേടുക.' },
  btn_listen: { hi: 'कथा सुनें', en: 'Listen Katha', sa: 'कथां शृण्वन्तु', gu: 'કથા સાંભળો', mr: 'कथा ऐका', bn: 'কথা শুনুন', ta: 'கதை கேளுங்கள்', te: 'కథ వినండి', kn: 'ಕಥೆ ಕೇಳಿ', ml: 'കഥ കേൾക്കൂ' },
  btn_upcoming: { hi: 'आगामी कार्यक्रम', en: 'Upcoming Events', sa: 'आगामिनः कार्यक्रमाः', gu: 'આગામી કાર્યક્રમો', mr: 'आगामी कार्यक्रम', bn: 'আগামী অনুষ্ঠান', ta: 'வரவிருக்கும் நிகழ்ச்சிகள்', te: 'రాబోయే కార్యక్రమాలు', kn: 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು', ml: 'വരാനിരിക്കുന്ന പരിപാടികൾ' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'hi';
  });

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
