const baseInfo = {
  establishedYear: 1985,
  legacyYears: '42+',
  patientsTreated: '1,00,000+',
  addressMapUrl:
    'https://www.google.com/maps?q=Timber+Area,+Gokul+Nagar,+Sangli,+Maharashtra+416416&output=embed',
  phones: {
    emergency: '+91 82755 65103',
    emergencyRaw: '8275565103',
    reception1: '0233 237 5105',
    reception2: '0233 232 4106',
    ambulancePlaceholder: '+91 82755 65103',
    whatsapp: '918275565103',
    email: 'care@mehtahospitalsangli.com',
  },
};

const localizedHospitalData = {
  en: {
    name: 'Mehta Multi-speciality Hospital',
    shortName: 'Mehta Hospital',
    tagline: 'Cure with Compassion',
    subBrand: 'Mehta Multi-speciality Eye Care & Laser Centre',
    accreditation: 'NABH Certified',
    address: {
      line1: 'Plot 66, Sangli College Road / Timber Area',
      line2: 'Gokul Nagar, Sangli, Maharashtra 416416',
      short: 'Sangli College Road / Timber Area, Gokul Nagar, Sangli',
      mapEmbedUrl: baseInfo.addressMapUrl,
    },
    timings: {
      emergency: '24 Hours / 7 Days (Open Always)',
      opd: 'Mon – Sat: 9:30 AM – 2:00 PM & 5:30 PM – 8:30 PM',
      sundayOpd: 'Sunday: Emergency & Critical Care Open 24/7',
    },
    stats: [
      { value: 22, suffix: '-Bed', label: 'Medical & Surgical ICU', icon: 'BedDouble' },
      { value: 15, suffix: '+', label: 'Medical & Surgical Specialties', icon: 'Stethoscope' },
      { value: 64, suffix: '-Slice', label: '3D CT Scan & MRI Diagnostics', icon: 'ScanLine' },
      { value: 42, suffix: '+ Yrs', label: 'Legacy of Trust (Since 1985)', icon: 'Award' },
    ],
    insurancePartners: [
      'MJPJAY (Mahatma Jyotirao Phule Jan Arogya Yojana)',
      'Ayushman Bharat (PM-JAY)',
      'Star Health & Allied Insurance',
      'HDFC ERGO Health',
      'ICICI Lombard',
      'New India Assurance',
      'United India Insurance',
      'Oriental Insurance',
      'Medi Assist TPA',
      'MDIndia Health TPA',
      'Paramount Health Services',
      'Bajaj Allianz General Insurance',
    ],
    testimonials: [
      {
        id: 1,
        name: 'Rajeshwari Kulkarni',
        location: 'Vishrambag, Sangli',
        department: 'General & Laparoscopic Surgery',
        quote:
          'Dr. Ajit Mehta explained every step of my laparoscopic procedure with patience and warmth. The ICU monitoring and nursing staff made my recovery completely stress-free.',
        rating: 5,
      },
      {
        id: 2,
        name: 'Suresh Patil',
        location: 'Miraj, Sangli',
        department: 'Critical Care & Trauma',
        quote:
          'When my father needed urgent midnight cardiac and ICU care, the 24/7 emergency team responded within minutes. Having CT scan and pathology in-house saved crucial time.',
        rating: 5,
      },
      {
        id: 3,
        name: 'Snehal Deshmukh',
        location: 'Gokul Nagar, Sangli',
        department: 'Cashless MJPJAY Desk',
        quote:
          'The dedicated insurance & MJPJAY desk handled all cashless documentation smoothly without making our family run around. Truly NABH-grade care right here in Sangli.',
        rating: 5,
      },
    ],
  },

  mr: {
    name: 'मेहता मल्टी-स्पेशालिटी हॉस्पिटल',
    shortName: 'मेहता हॉस्पिटल',
    tagline: 'करुणेसह उपचार',
    subBrand: 'मेहता मल्टी-स्पेशालिटी आय केअर अँड लेझर सेंटर',
    accreditation: 'NABH प्रमाणित',
    address: {
      line1: 'प्लॉट ६६, सांगली कॉलेज रोड / टिंबर एरिया',
      line2: 'गोकुळ नगर, सांगली, महाराष्ट्र ४१६४१६',
      short: 'सांगली कॉलेज रोड / टिंबर एरिया, गोकुळ नगर, सांगली',
      mapEmbedUrl: baseInfo.addressMapUrl,
    },
    timings: {
      emergency: '२४ तास / ७ दिवस (सदैव सुरू)',
      opd: 'सोम – शनि: सकाळी ९:३० – २:०० आणि संध्या. ५:३० – ८:३०',
      sundayOpd: 'रविवार: आपत्कालीन व अतिदक्षता सेवा २४/७ सुरू',
    },
    stats: [
      { value: 22, suffix: '-बेड', label: 'मेडिकल व सर्जिकल ICU', icon: 'BedDouble' },
      { value: 15, suffix: '+', label: 'मेडिकल व सर्जिकल विभाग', icon: 'Stethoscope' },
      { value: 64, suffix: '-स्लाईस', label: '3D CT स्कॅन व MRI निदान', icon: 'ScanLine' },
      { value: 42, suffix: '+ वर्षे', label: 'विश्वासाची परंपरा (१९८५ पासून)', icon: 'Award' },
    ],
    insurancePartners: [
      'MJPJAY (महात्मा ज्योतिराव फुले जन आरोग्य योजना)',
      'आयुष्मान भारत (PM-JAY)',
      'स्टार हेल्थ अँड अलाइड इन्शुरन्स',
      'HDFC ERGO हेल्थ',
      'ICICI लोम्बार्ड',
      'न्यू इंडिया अ‍ॅश्युरन्स',
      'युनायटेड इंडिया इन्शुरन्स',
      'ओरिएंटल इन्शुरन्स',
      'मेडी असिस्ट TPA',
      'MDIndia हेल्थ TPA',
      'पॅरामाउंट हेल्थ सर्व्हिसेस',
      'बजाज अलियांझ जनरल इन्शुरन्स',
    ],
    testimonials: [
      {
        id: 1,
        name: 'राजेश्वरी कुलकर्णी',
        location: 'विश्रामबाग, सांगली',
        department: 'जनरल व लॅपरोस्कोपिक सर्जरी',
        quote:
          'डॉ. अजित मेहता यांनी माझ्या लॅपरोस्कोपिक शस्त्रक्रियेची प्रत्येक माहिती अत्यंत धीराने समजावून सांगितली. ICU व नर्सिंग टीममुळे माझी प्रकृती लवकर सुधारली.',
        rating: 5,
      },
      {
        id: 2,
        name: 'सुरेश पाटील',
        location: 'मिरज, सांगली',
        department: 'अतिदक्षता व ट्रॉमा केअर',
        quote:
          'मध्यरात्री माझ्या वडिलांना हृदयविकाराच्या त्रासामुळे तातडीच्या ICU उपचारांची गरज होती. इन-हाऊस CT स्कॅन आणि लॅबमुळे अनमोल वेळ वाचला.',
        rating: 5,
      },
      {
        id: 3,
        name: 'स्नेहल देशमुख',
        location: 'गोकुळ नगर, सांगली',
        department: 'कॅशलेस MJPJAY कक्ष',
        quote:
          'येथील विमा व MJPJAY कक्षाने सर्व कॅशलेस कागदपत्रे सहज पूर्ण केली. सांगलीतच NABH दर्जाची सेवा मिळाली याचा आम्हाला खूप आनंद आहे.',
        rating: 5,
      },
    ],
  },

  kn: {
    name: 'ಮೆಹ್ತಾ ಮಲ್ಟಿ-ಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆ',
    shortName: 'ಮೆಹ್ತಾ ಆಸ್ಪತ್ರೆ',
    tagline: 'ಕರುಣೆಯೊಂದಿಗೆ ಚಿಕಿತ್ಸೆ',
    subBrand: 'ಮೆಹ್ತಾ ಮಲ್ಟಿ-ಸ್ಪೆಷಾಲಿಟಿ ಐ ಕೇರ್ ಮತ್ತು ಲೇಸರ್ ಸೆಂಟರ್',
    accreditation: 'NABH ಪ್ರಮಾಣೀಕೃತ',
    address: {
      line1: 'ಪ್ಲಾಟ್ 66, ಸಾಂಗ್ಲಿ ಕಾಲೇಜು ರಸ್ತೆ / ಟಿಂಬರ್ ಏರಿಯಾ',
      line2: 'ಗೋಕುಲ ನಗರ, ಸಾಂಗ್ಲಿ, ಮಹಾರಾಷ್ಟ್ರ 416416',
      short: 'ಸಾಂಗ್ಲಿ ಕಾಲೇಜು ರಸ್ತೆ / ಟಿಂಬರ್ ಏರಿಯಾ, ಗೋಕುಲ ನಗರ, ಸಾಂಗ್ಲಿ',
      mapEmbedUrl: baseInfo.addressMapUrl,
    },
    timings: {
      emergency: '24 ಗಂಟೆಗಳು / 7 ದಿನಗಳು (ಸದಾ ತೆರೆದಿರುತ್ತದೆ)',
      opd: 'ಸೋಮ – ಶನಿ: ಬೆಳಿಗ್ಗೆ 9:30 – 2:00 ಮತ್ತು ಸಂಜೆ 5:30 – 8:30',
      sundayOpd: 'ಭಾನುವಾರ: ತುರ್ತು ಮತ್ತು ICU ಸೇವೆ 24/7 ಲಭ್ಯ',
    },
    stats: [
      { value: 22, suffix: '-ಹಾಸಿಗೆ', label: 'ಮೆಡಿಕಲ್ ಮತ್ತು ಸರ್ಜಿಕಲ್ ICU', icon: 'BedDouble' },
      { value: 15, suffix: '+', label: 'ವೈದ್ಯಕೀಯ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಭಾಗಗಳು', icon: 'Stethoscope' },
      { value: 64, suffix: '-ಸ್ಲೈಸ್', label: '3D CT ಸ್ಕ್ಯಾನ್ ಮತ್ತು MRI', icon: 'ScanLine' },
      { value: 42, suffix: '+ ವರ್ಷ', label: 'ವಿಶ್ವಾಸದ ಪರಂಪರೆ (1985 ರಿಂದ)', icon: 'Award' },
    ],
    insurancePartners: [
      'MJPJAY (ಮಹಾತ್ಮ ಜ್ಯೋತಿರಾವ್ ಫುಲೆ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ)',
      'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ (PM-JAY)',
      'ಸ್ಟಾರ್ ಹೆಲ್ತ್ ಇನ್ಶುರೆನ್ಸ್',
      'HDFC ERGO ಹೆಲ್ತ್',
      'ICICI ಲೊಂಬಾರ್ಡ್',
      'ನ್ಯೂ ಇಂಡಿಯಾ ಅಶ್ಯೂರೆನ್ಸ್',
      'ಯುನೈಟೆಡ್ ಇಂಡಿಯಾ ಇನ್ಶುರೆನ್ಸ್',
      'ಓರಿಯಂಟಲ್ ಇನ್ಶುರೆನ್ಸ್',
      'ಮೆಡಿ ಅಸಿಸ್ಟ್ TPA',
      'MDIndia ಹೆಲ್ತ್ TPA',
      'ಪ್ಯಾರಾಮೌಂಟ್ ಹೆಲ್ತ್ ಸೇವೆಗಳು',
      'ಬಜಾಜ್ ಅಲಿಯಾನ್ಸ್ ಜನರಲ್ ಇನ್ಶುರೆನ್ಸ್',
    ],
    testimonials: [
      {
        id: 1,
        name: 'ರಾಜೇಶ್ವರಿ ಕುಲಕರ್ಣಿ',
        location: 'ವಿಶ್ರಾಮಬಾಗ್, ಸಾಂಗ್ಲಿ',
        department: 'ಜನರಲ್ ಮತ್ತು ಲ್ಯಾಪರೋಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        quote:
          'ಡಾ. ಅಜಿತ್ ಮೆಹ್ತಾ ಅವರು ನನ್ನ ಲ್ಯಾಪರೋಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನು ತಾಳ್ಮೆಯಿಂದ ವಿವರಿಸಿದರು. ICU ಮತ್ತು ಶುಶ್ರೂಷಾ ಸಿಬ್ಬಂದಿಯಿಂದ ನನ್ನ ಚೇತರಿಕೆ ಸುಲಭವಾಯಿತು.',
        rating: 5,
      },
      {
        id: 2,
        name: 'ಸುರೇಶ್ ಪಾಟೀಲ್',
        location: 'ಮಿರಜ್, ಸಾಂಗ್ಲಿ',
        department: 'ತೀವ್ರ ನಿಗಾ ಮತ್ತು ಟ್ರಾಮಾ ಸೇವೆ',
        quote:
          'ಮಧ್ಯರಾತ್ರಿ ನನ್ನ ತಂದೆಗೆ ತುರ್ತು ಹೃದಯ ಮತ್ತು ICU ಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿದ್ದಾಗ 24/7 ತಂಡ ತಕ್ಷಣ ಸ್ಪಂದಿಸಿತು. ಆಸ್ಪತ್ರೆಯೊಳಗೇ CT ಸ್ಕ್ಯಾನ್ ಇದ್ದುದರಿಂದ ಅಮೂಲ್ಯ ಸಮಯ ಉಳಿಯಿತು.',
        rating: 5,
      },
      {
        id: 3,
        name: 'ಸ್ನೇಹಲ್ ದೇಶಮುಖ್',
        location: 'ಗೋಕುಲ ನಗರ, ಸಾಂಗ್ಲಿ',
        department: 'ಕ್ಯಾಶ್‌ಲೆಸ್ MJPJAY ಕೇಂದ್ರ',
        quote:
          'ಇಲ್ಲಿನ ವಿಮಾ ಮತ್ತು MJPJAY ಕೇಂದ್ರವು ಎಲ್ಲಾ ಕ್ಯಾಶ್‌ಲೆಸ್ ದಾಖಲೆಗಳನ್ನು ಸುಗಮವಾಗಿ ನಿರ್ವಹಿಸಿತು. ಸಾಂಗ್ಲಿಯಲ್ಲೇ NABH ಮಟ್ಟದ ಆರೈಕೆ ದೊರೆತಿದೆ.',
        rating: 5,
      },
    ],
  },
};

export function getHospitalInfo(lang = 'en') {
  return {
    ...baseInfo,
    ...(localizedHospitalData[lang] || localizedHospitalData.en),
  };
}

export const hospitalInfo = getHospitalInfo('en');
