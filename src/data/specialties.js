const categoryLabels = {
  en: [
    { key: 'All', label: 'All' },
    { key: 'Medical', label: 'Medical' },
    { key: 'Surgical', label: 'Surgical' },
    { key: 'Super-Speciality', label: 'Super-Speciality' },
  ],
  mr: [
    { key: 'All', label: 'सर्व' },
    { key: 'Medical', label: 'मेडिकल' },
    { key: 'Surgical', label: 'सर्जिकल' },
    { key: 'Super-Speciality', label: 'सुपर-स्पेशालिटी' },
  ],
  kn: [
    { key: 'All', label: 'ಎಲ್ಲಾ' },
    { key: 'Medical', label: 'ಮೆಡಿಕಲ್' },
    { key: 'Surgical', label: 'ಸರ್ಜಿಕಲ್' },
    { key: 'Super-Speciality', label: 'ಸೂಪರ್-ಸ್ಪೆಷಾಲಿಟಿ' },
  ],
};

const baseSpecialties = [
  {
    id: 'general-medicine',
    categoryKey: 'Medical',
    icon: 'Stethoscope',
    image: '/images/specialties/general-medicine.jpg',
    featured: true,
    en: {
      name: 'General Medicine',
      category: 'Medical',
      tagline: 'Comprehensive adult healthcare, chronic disease & fever management.',
      description:
        'Evidence-based diagnosis and long-term management of diabetes, hypertension, thyroid disorders, infectious diseases, respiratory illnesses, and complex medical emergencies.',
      treatments: [
        'Diabetes & Metabolic Care',
        'Hypertension & Cardiac Risk Management',
        'Acute Fever, Dengue & Sepsis Care',
        'Thyroid & Endocrine Disorders',
        'Preventive Executive Health Checkups',
      ],
    },
    mr: {
      name: 'जनरल मेडिसिन',
      category: 'मेडिकल',
      tagline: 'मधुमेह, रक्तदाब, ताप व सर्वसाधारण आजारांवर सखोल उपचार.',
      description:
        'मधुमेह, उच्च रक्तदाब, थायरॉईड विकार, संसर्गजन्य आजार, श्वसन विकार आणि गुंतागुंतीच्या वैद्यकीय आपत्कालीन स्थितीचे अचूक निदान व दीर्घकालीन उपचार.',
      treatments: [
        'मधुमेह व चयापचय उपचार',
        'उच्च रक्तदाब व हृदय जोखीम व्यवस्थापन',
        'डेंग्यू, तीव्र ताप व सेप्सिस उपचार',
        'थायरॉईड व हार्मोन विकार',
        'प्रतिबंधात्मक संपूर्ण आरोग्य तपासणी',
      ],
    },
    kn: {
      name: 'ಜನರಲ್ ಮೆಡಿಸಿನ್',
      category: 'ಮೆಡಿಕಲ್',
      tagline: 'ವಯಸ್ಕರ ಸಮಗ್ರ ಆರೋಗ್ಯ ರಕ್ಷಣೆ, ದೀರ್ಘಕಾಲೀನ ಕಾಯಿಲೆ ಮತ್ತು ಜ್ವರ ಚಿಕಿತ್ಸೆ.',
      description:
        'ಮಧುಮೇಹ, ಅಧಿಕ ರಕ್ತದೊತ್ತಡ, ಥೈರಾಯ್ಡ್, ಸಾಂಕ್ರಾಮಿಕ ರೋಗಗಳು, ಉಸಿರಾಟದ ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಸಂಕೀರ್ಣ ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ನಿಖರ ಚಿಕಿತ್ಸೆ.',
      treatments: [
        'ಮಧುಮೇಹ ಮತ್ತು ಮೆಟಾಬಾಲಿಕ್ ಆರೈಕೆ',
        'ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಹೃದಯ ಅಪಾಯ ನಿರ್ವಹಣೆ',
        'ತೀವ್ರ ಜ್ವರ, ಡೆಂಗ್ಯೂ ಮತ್ತು ಸೆಪ್ಸಿಸ್ ಚಿಕಿತ್ಸೆ',
        'ಥೈರಾಯ್ಡ್ ಮತ್ತು ಹಾರ್ಮೋನ್ ತೊಂದರೆಗಳು',
        'ಸಂಪೂರ್ಣ ಆರೋಗ್ಯ ತಪಾಸಣೆ',
      ],
    },
  },
  {
    id: 'general-laparoscopic-surgery',
    categoryKey: 'Surgical',
    icon: 'Scissors',
    image: '/images/specialties/general-laparoscopic-surgery.jpg',
    featured: true,
    en: {
      name: 'General & Laparoscopic Surgery',
      category: 'Surgical',
      tagline: 'Minimally invasive keyhole surgery for faster recovery.',
      description:
        'Led by senior surgical expertise, offering painless, minimal-scar laparoscopic procedures, gastrointestinal surgeries, hernia repairs, and emergency trauma surgery.',
      treatments: [
        'Laparoscopic Cholecystectomy (Gallbladder)',
        'Laparoscopic Appendix & Hernia Repair',
        'Thyroid, Breast & Soft Tissue Surgeries',
        'Gastrointestinal & Colorectal Procedures',
        'Laser Proctology (Piles, Fissure, Fistula)',
      ],
    },
    mr: {
      name: 'जनरल व लॅपरोस्कोपिक सर्जरी',
      category: 'सर्जिकल',
      tagline: 'जलद बरे होण्यासाठी आधुनिक दुर्बिणीद्वारे (की-होल) शस्त्रक्रिया.',
      description:
        'अनुभवी शल्यविशारदांच्या नेतृत्वाखाली अल्प-वेदनादायक लॅपरोस्कोपिक शस्त्रक्रिया, पोटाचे विकार, हर्निया दुरुस्ती व आपत्कालीन शस्त्रक्रिया.',
      treatments: [
        'लॅपरोस्कोपिक पित्ताशय शस्त्रक्रिया',
        'अपेंडिक्स व हर्निया शस्त्रक्रिया',
        'थायरॉईड, स्तन व गाठींच्या शस्त्रक्रिया',
        'जठर व आतड्यांच्या शस्त्रक्रिया',
        'लेझर प्रॉक्टॉलॉजी (मूळव्याध, फिशर, भगंदर)',
      ],
    },
    kn: {
      name: 'ಜನರಲ್ ಮತ್ತು ಲ್ಯಾಪರೋಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
      category: 'ಸರ್ಜಿಕಲ್',
      tagline: 'ವೇಗದ ಚೇತರಿಕೆಗಾಗಿ ಕೀ-ಹೋಲ್ (ದುರ್ಬೀನ್) ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
      description:
        'ಹಿರಿಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರ ನೇತೃತ್ವದಲ್ಲಿ ಕಡಿಮೆ ನೋವಿನ ಲ್ಯಾಪರೋಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು, ಜಠರ-ಕರುಳಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಹರ್ನಿಯಾ ಮತ್ತು ತುರ್ತು ಟ್ರಾಮಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
      treatments: [
        'ಲ್ಯಾಪರೋಸ್ಕೋಪಿಕ್ ಪಿತ್ತಕೋಶ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ಅಪೆಂಡಿಕ್ಸ್ ಮತ್ತು ಹರ್ನಿಯಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ಥೈರಾಯ್ಡ್ ಮತ್ತು ಮೃದು ಅಂಗಾಂಶ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ಜಠರ ಮತ್ತು ಕರುಳಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು',
        'ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ (ಪೈಲ್ಸ್, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ)',
      ],
    },
  },
  {
    id: 'orthopedics-joint-replacement',
    categoryKey: 'Surgical',
    icon: 'Bone',
    image: '/images/specialties/orthopedics-joint-replacement.jpg',
    featured: true,
    en: {
      name: 'Orthopedics & Joint Replacement',
      category: 'Surgical',
      tagline: 'Total knee/hip replacement, trauma & spine care.',
      description:
        'Specialized orthopedic care for complex fractures, polytrauma, sports injuries, arthritis management, and precision total knee & hip replacement surgeries.',
      treatments: [
        'Total Knee & Hip Replacement',
        '24/7 Polytrauma & Fracture Fixation',
        'Arthroscopy & Ligament Reconstruction',
        'Spine Care & Disc Management',
        'Post-Operative Physiotherapy Rehab',
      ],
    },
    mr: {
      name: 'ऑर्थोपेडिक्स व जॉइंट रिप्लेसमेंट',
      category: 'सर्जिकल',
      tagline: 'गुडघा व खुबा प्रत्यारोपण, अपघात व मणक्याचे उपचार.',
      description:
        'गुंतागुंतीचे फ्रॅक्चर, अपघातग्रस्त अस्थिरोग, क्रीडा दुखापती, संधिवात आणि अचूक गुडघा व खुबा प्रत्यारोपण शस्त्रक्रिया.',
      treatments: [
        'टोटल नी व हिप रिप्लेसमेंट',
        '२४/७ पॉलिट्रॉमा व फ्रॅक्चर फिक्सेशन',
        'आर्थ्रोस्कोपी व लिगामेंट शस्त्रक्रिया',
        'मणका व स्लिप डिस्क उपचार',
        'शस्त्रक्रियेनंतरचे फिजिओथेरपी पुनर्वसन',
      ],
    },
    kn: {
      name: 'ಆರ್ಥೋಪೆಡಿಕ್ಸ್ ಮತ್ತು ಜಾಯಿಂಟ್ ರಿಪ್ಲೇಸ್‌ಮೆಂಟ್',
      category: 'ಸರ್ಜಿಕಲ್',
      tagline: 'ಮೊಣಕಾಲು/ಸೊಂಟ ಬದಲಾವಣೆ, ಟ್ರಾಮಾ ಮತ್ತು ಬೆನ್ನುಮೂಳೆ ಆರೈಕೆ.',
      description:
        'ಸಂಕೀರ್ಣ ಮೂಳೆ ಮುರಿತಗಳು, ಪಾಲಿಟ್ರಾಮಾ, ಕ್ರೀಡಾ ಗಾಯಗಳು, ಸಂಧಿವಾತ ಮತ್ತು ನಿಖರ ಮೊಣಕಾಲು ಹಾಗೂ ಸೊಂಟದ ಕೀಲು ಬದಲಾವಣೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
      treatments: [
        'ಸಂಪೂರ್ಣ ಮೊಣಕಾಲು ಮತ್ತು ಸೊಂಟದ ಕೀಲು ಬದಲಾವಣೆ',
        '24/7 ಪಾಲಿಟ್ರಾಮಾ ಮತ್ತು ಮೂಳೆ ಮುರಿತ ಚಿಕಿತ್ಸೆ',
        'ಆರ್ಥ್ರೋಸ್ಕೋಪಿ ಮತ್ತು ಲಿಗಮೆಂಟ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ಬೆನ್ನುಮೂಳೆ ಮತ್ತು ಡಿಸ್ಕ್ ಚಿಕಿತ್ಸೆ',
        'ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನಂತರದ ಫಿಸಿಯೋಥೆರಪಿ',
      ],
    },
  },
  {
    id: 'neurology-neurosurgery',
    categoryKey: 'Super-Speciality',
    icon: 'Brain',
    image: '/images/specialties/neurology-neurosurgery.jpg',
    featured: true,
    en: {
      name: 'Neurology & Neurosurgery',
      category: 'Super-Speciality',
      tagline: 'Rapid stroke intervention, brain & spine neurosurgery.',
      description:
        'Round-the-clock neuro-emergency coverage backed by 64-slice CT, MRI, and neuro-ICU care for stroke, head trauma, epilepsy, and brain & spine tumors.',
      treatments: [
        'Acute Stroke Thrombolysis & Care',
        'Head Injury & Neuro-Trauma Surgery',
        'Microsurgical Brain & Spine Procedures',
        'Epilepsy, Migraine & Neuropathy Clinic',
        'Neuro-Critical Care Monitoring',
      ],
    },
    mr: {
      name: 'न्यूरोलॉजी व न्यूरोसर्जरी',
      category: 'सुपर-स्पेशालिटी',
      tagline: 'जलद स्ट्रोक उपचार, मेंदू व मणक्याच्या शस्त्रक्रिया.',
      description:
        '६४-स्लाईस CT, MRI आणि न्यूरो-ICU च्या सहाय्याने स्ट्रोक, डोक्याला दुखापत, फिट्स आणि मेंदू व मणक्याच्या गाठींवर २४ तास उपचार.',
      treatments: [
        'स्ट्रोक (पक्षाघात) त्वरित उपचार',
        'डोक्याची दुखापत व न्यूरो-ट्रॉमा सर्जरी',
        'मायक्रोसर्जिकल मेंदू व मणका शस्त्रक्रिया',
        'मिरगी, मायग्रेन व नसांचे विकार',
        'न्यूरो-क्रिटिकल केअर मॉनिटरिंग',
      ],
    },
    kn: {
      name: 'ನ್ಯೂರಾಲಜಿ ಮತ್ತು ನ್ಯೂರೋಸರ್ಜರಿ',
      category: 'ಸೂಪರ್-ಸ್ಪೆಷಾಲಿಟಿ',
      tagline: 'ತ್ವರಿತ ಸ್ಟ್ರೋಕ್ ಚಿಕಿತ್ಸೆ, ಮೆದುಳು ಮತ್ತು ಬೆನ್ನುಮೂಳೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
      description:
        '64-ಸ್ಲೈಸ್ CT, MRI ಮತ್ತು ನ್ಯೂರೋ-ICU ಬೆಂಬಲದೊಂದಿಗೆ ಸ್ಟ್ರೋಕ್, ತಲೆ ಗಾಯ, ಅಪಸ್ಮಾರ ಹಾಗೂ ಮೆದುಳು-ಬೆನ್ನುಮೂಳೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ 24/7 ಸೇವೆ.',
      treatments: [
        'ತೀವ್ರ ಸ್ಟ್ರೋಕ್ (ಪಾರ್ಶ್ವವಾಯು) ಚಿಕಿತ್ಸೆ',
        'ತಲೆ ಗಾಯ ಮತ್ತು ನ್ಯೂರೋ-ಟ್ರಾಮಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ಮೈಕ್ರೋಸರ್ಜಿಕಲ್ ಮೆದುಳು ಮತ್ತು ಬೆನ್ನುಮೂಳೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ಅಪಸ್ಮಾರ, ಮೈಗ್ರೇನ್ ಮತ್ತು ನರರೋಗ ಚಿಕಿತ್ಸಾಲಯ',
        'ನ್ಯೂರೋ-ಕ್ರಿಟಿಕಲ್ ಕೇರ್ ಮೇಲ್ವಿಚಾರಣೆ',
      ],
    },
  },
  {
    id: 'cardiology',
    categoryKey: 'Super-Speciality',
    icon: 'HeartPulse',
    image: '/images/specialties/cardiology.jpg',
    featured: true,
    en: {
      name: 'Cardiology',
      category: 'Super-Speciality',
      tagline: '2D Echo, ECG, Colour Doppler & acute cardiac ICU care.',
      description:
        'Preventive and acute cardiac care with 24/7 ECG, bedside 2D Echo, Colour Doppler, troponin biomarkers, and intensive coronary monitoring in our 22-bed ICU.',
      treatments: [
        'Acute Chest Pain & Heart Attack Stabilization',
        '2D Echocardiography & Colour Doppler',
        'Heart Failure & Arrhythmia Management',
        'Hypertension & Lipid Clinic',
        'Pre-Operative Cardiac Fitness Assessment',
      ],
    },
    mr: {
      name: 'कार्डिओलॉजी (हृदयरोग)',
      category: 'सुपर-स्पेशालिटी',
      tagline: '2D Echo, ECG, कलर डॉपलर व कार्डियाक ICU सेवा.',
      description:
        '२२-बेड ICU मध्ये २४/७ ECG, बेडसाईड 2D Echo, कलर डॉपलर, ट्रोपोनिन तपासणीसह हृदयविकारावर प्रतिबंधात्मक व तातडीचे उपचार.',
      treatments: [
        'छातीत दुखणे व हृदयविकाराचा झटका नियंत्रण',
        '2D इकोकार्डिओग्राफी व कलर डॉपलर',
        'हार्ट फेल्युअर व ठोक्यांचे विकार व्यवस्थापन',
        'उच्च रक्तदाब व कोलेस्टेरॉल क्लिनिक',
        'शस्त्रक्रियेपूर्वीची हृदय तपासणी',
      ],
    },
    kn: {
      name: 'ಕಾರ್ಡಿಯಾಲಜಿ (ಹೃದ್ರೋಗ ವಿಭಾಗ)',
      category: 'ಸೂಪರ್-ಸ್ಪೆಷಾಲಿಟಿ',
      tagline: '2D Echo, ECG, ಕಲರ್ ಡಾಪ್ಲರ್ ಮತ್ತು ತೀವ್ರ ಹೃದಯ ICU ಆರೈಕೆ.',
      description:
        'ನಮ್ಮ 22-ಹಾಸಿಗೆಗಳ ICU ನಲ್ಲಿ 24/7 ECG, ಬೆಡ್‌ಸೈಡ್ 2D Echo, ಕಲರ್ ಡಾಪ್ಲರ್ ಮತ್ತು ತೀವ್ರ ಹೃದಯ ನಿಗಾ ಚಿಕಿತ್ಸೆ.',
      treatments: [
        'ಎದೆ ನೋವು ಮತ್ತು ಹೃದಯಾಘಾತ ತುರ್ತು ಸ್ಥಿರೀಕರಣ',
        '2D ಎಕೋಕಾರ್ಡಿಯೋಗ್ರಫಿ ಮತ್ತು ಕಲರ್ ಡಾಪ್ಲರ್',
        'ಹೃದಯ ವೈಫಲ್ಯ ಮತ್ತು ಅನಿಯಮಿತ ಹೃದಯ ಬಡಿತ ಚಿಕಿತ್ಸೆ',
        'ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಲಿಪಿಡ್ ಚಿಕಿತ್ಸಾಲಯ',
        'ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಪೂರ್ವ ಹೃದಯ ಕ್ಷಮತೆ ಪರೀಕ್ಷೆ',
      ],
    },
  },
  {
    id: 'ophthalmology-eye-surgery',
    categoryKey: 'Surgical',
    icon: 'Eye',
    image: '/images/specialties/ophthalmology-eye-surgery.jpg',
    featured: true,
    en: {
      name: 'Ophthalmology / Eye Surgery',
      category: 'Surgical',
      tagline: 'Mehta Multi-speciality Eye Care & Laser Centre.',
      description:
        'Dedicated eye care wing offering painless phacoemulsification cataract surgery, retinal evaluations, glaucoma management, and precision laser eye treatments.',
      treatments: [
        'Micro-Incision Cataract Surgery (Phaco)',
        'Laser Vision & Diabetic Retinopathy Care',
        'Glaucoma Screening & Management',
        'Pediatric & Squint Eye Evaluations',
        'Ocular Trauma & Emergency Eye Care',
      ],
    },
    mr: {
      name: 'नेत्ररोग व लेझर आय केअर',
      category: 'सर्जिकल',
      tagline: 'मेहता मल्टी-स्पेशालिटी आय केअर अँड लेझर सेंटर.',
      description:
        'वेदनाविरहित फेको मोतीबिंदू शस्त्रक्रिया, रेटिना तपासणी, काचबिंदू उपचार आणि अचूक लेझर नेत्रचिकित्सा सुविधा.',
      treatments: [
        'फेको पद्धतीने मोतीबिंदू शस्त्रक्रिया',
        'लेझर व्हिजन व डायबेटिक रेटिनोपॅथी उपचार',
        'काचबिंदू (ग्लॉकोमा) तपासणी व उपचार',
        'बालनेत्र तपासणी व तिरळेपणा उपचार',
        'डोळ्यांच्या दुखापतीवर आपत्कालीन उपचार',
      ],
    },
    kn: {
      name: 'ನೇತ್ರವಿಜ್ಞಾನ / ಕಣ್ಣಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
      category: 'ಸರ್ಜಿಕಲ್',
      tagline: 'ಮೆಹ್ತಾ ಮಲ್ಟಿ-ಸ್ಪೆಷಾಲಿಟಿ ಐ ಕೇರ್ ಮತ್ತು ಲೇಸರ್ ಸೆಂಟರ್.',
      description:
        'ನೋವುರಹಿತ ಫೇಕೋ ಕ್ಯಾಟರಾಕ್ಟ್ (ಮೋತಿಬಿಂದು) ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ರೆಟಿನಾ ಪರೀಕ್ಷೆ, ಗ್ಲುಕೋಮಾ ಚಿಕಿತ್ಸೆ ಮತ್ತು ನಿಖರ ಲೇಸರ್ ಕಣ್ಣಿನ ಚಿಕಿತ್ಸೆ.',
      treatments: [
        'ಸೂಕ್ಷ್ಮ ಛೇದನ ಕ್ಯಾಟರಾಕ್ಟ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ (Phaco)',
        'ಲೇಸರ್ ದೃಷ್ಟಿ ಮತ್ತು ಡಯಾಬಿಟಿಕ್ ರೆಟಿನೋಪತಿ ಆರೈಕೆ',
        'ಗ್ಲುಕೋಮಾ ತಪಾಸಣೆ ಮತ್ತು ಚಿಕಿತ್ಸೆ',
        'ಮಕ್ಕಳ ಕಣ್ಣು ಮತ್ತು ಮೆಳ್ಳೆಗಣ್ಣು ಪರೀಕ್ಷೆ',
        'ಕಣ್ಣಿನ ಗಾಯ ಮತ್ತು ತುರ್ತು ನೇತ್ರ ಸೇವೆ',
      ],
    },
  },
  {
    id: 'nephrology-dialysis',
    categoryKey: 'Super-Speciality',
    icon: 'Droplets',
    image: '/images/specialties/nephrology-dialysis.jpg',
    featured: false,
    en: {
      name: 'Nephrology & Dialysis',
      category: 'Super-Speciality',
      tagline: 'Kidney care, hypertension & critical renal support.',
      description:
        'Comprehensive evaluation of acute kidney injury, chronic kidney disease, electrolyte imbalances, and ICU-integrated dialysis support.',
      treatments: [
        'Chronic Kidney Disease (CKD) Management',
        'Acute Renal Failure & ICU Dialysis',
        'Diabetic Nephropathy Prevention',
        'Electrolyte & Acid-Base Correction',
      ],
    },
    mr: {
      name: 'नेफ्रोलॉजी व डायलिसिस',
      category: 'सुपर-स्पेशालिटी',
      tagline: 'मूत्रपिंड विकार, रक्तदाब व ICU डायलिसिस सेवा.',
      description:
        'तीव्र व दीर्घकालीन मूत्रपिंड विकार, इलेक्ट्रोलाइट असंतुलन आणि ICU डायलिसिस सेवेचे संपूर्ण व्यवस्थापन.',
      treatments: [
        'दीर्घकालीन मूत्रपिंड आजार (CKD) उपचार',
        'तीव्र मूत्रपिंड निकामी व ICU डायलिसिस',
        'मधुमेही मूत्रपिंड विकार प्रतिबंध',
        'इलेक्ट्रोलाइट व अ‍ॅसिड-बेस समतोल',
      ],
    },
    kn: {
      name: 'ನೆಫ್ರಾಲಜಿ ಮತ್ತು ಡಯಾಲಿಸಿಸ್',
      category: 'ಸೂಪರ್-ಸ್ಪೆಷಾಲಿಟಿ',
      tagline: 'ಮೂತ್ರಪಿಂಡದ ಆರೈಕೆ, ರಕ್ತದೊತ್ತಡ ಮತ್ತು ICU ಡಯಾಲಿಸಿಸ್.',
      description:
        'ತೀವ್ರ ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ಮೂತ್ರಪಿಂಡ ಕಾಯಿಲೆ, ಎಲೆಕ್ಟ್ರೋಲೈಟ್ ಅಸಮತೋಲನ ಮತ್ತು ICU ಸಂಯೋಜಿತ ಡಯಾಲಿಸಿಸ್ ಸೇವೆ.',
      treatments: [
        'ದೀರ್ಘಕಾಲೀನ ಮೂತ್ರಪಿಂಡ ಕಾಯಿಲೆ (CKD) ನಿರ್ವಹಣೆ',
        'ತೀವ್ರ ಮೂತ್ರಪಿಂಡ ವೈಫಲ್ಯ ಮತ್ತು ICU ಡಯಾಲಿಸಿಸ್',
        'ಮಧುಮೇಹ ಸಂಬಂಧಿತ ಮೂತ್ರಪಿಂಡ ರಕ್ಷಣೆ',
        'ಎಲೆಕ್ಟ್ರೋಲೈಟ್ ಸಮತೋಲನ ಚಿಕಿತ್ಸೆ',
      ],
    },
  },
  {
    id: 'urology',
    categoryKey: 'Surgical',
    icon: 'Activity',
    image: '/images/specialties/urology.jpg',
    featured: false,
    en: {
      name: 'Urology',
      category: 'Surgical',
      tagline: 'Endoscopic kidney stone, prostate & urinary tract surgery.',
      description:
        'Advanced minimally invasive urology treatments including laser stone removal (URS/PCNL), TURP prostate surgery, and reconstructive urology.',
      treatments: [
        'Laser Kidney & Ureteric Stone Surgery',
        'TURP for Prostate Enlargement',
        'Urethral Stricture & Reconstructive Care',
        'Male Infertility & Uro-Oncology Screening',
      ],
    },
    mr: {
      name: 'युरॉलॉजी (मूत्रविकार शस्त्रक्रिया)',
      category: 'सर्जिकल',
      tagline: 'लेझर मुतखडा, प्रोस्टेट व मूत्रमार्गाच्या आधुनिक शस्त्रक्रिया.',
      description:
        'लेझरद्वारे मुतखडा काढणे (URS/PCNL), प्रोस्टेटसाठी TURP शस्त्रक्रिया व इतर मूत्रमार्ग शस्त्रक्रिया.',
      treatments: [
        'लेझर किडनी व मूत्रनलिका मुतखडा शस्त्रक्रिया',
        'प्रोस्टेट वाढीसाठी TURP शस्त्रक्रिया',
        'मूत्रमार्ग अडथळा व पुनर्रचना शस्त्रक्रिया',
        'पुरुष वंध्यत्व व युरो-ऑन्कॉलॉजी तपासणी',
      ],
    },
    kn: {
      name: 'ಯುರಾಲಜಿ (ಮೂತ್ರಶಾಸ್ತ್ರ)',
      category: 'ಸರ್ಜಿಕಲ್',
      tagline: 'ಲೇಸರ್ ಕಿಡ್ನಿ ಕಲ್ಲು, ಪ್ರಾಸ್ಟೇಟ್ ಮತ್ತು ಮೂತ್ರನಾಳ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
      description:
        'ಲೇಸರ್ ಕಿಡ್ನಿ ಕಲ್ಲು ತೆಗೆಯುವಿಕೆ (URS/PCNL), TURP ಪ್ರಾಸ್ಟೇಟ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಆಧುನಿಕ ಮೂತ್ರಶಾಸ್ತ್ರ ಚಿಕಿತ್ಸೆಗಳು.',
      treatments: [
        'ಲೇಸರ್ ಕಿಡ್ನಿ ಮತ್ತು ಮೂತ್ರನಾಳ ಕಲ್ಲು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ಪ್ರಾಸ್ಟೇಟ್ ಸಮಸ್ಯೆಗೆ TURP ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ಮೂತ್ರನಾಳ ಸಂಕುಚಿತ ಚಿಕಿತ್ಸೆ',
        'ಪುರುಷರ ಆರೋಗ್ಯ ಮತ್ತು ಯುರೋ-ಆಂಕಾಲಜಿ ತಪಾಸಣೆ',
      ],
    },
  },
  {
    id: 'oncology-cancer-care',
    categoryKey: 'Super-Speciality',
    icon: 'Ribbon',
    image: '/images/specialties/oncology-cancer-care.jpg',
    featured: false,
    en: {
      name: 'Oncology / Cancer Care',
      category: 'Super-Speciality',
      tagline: 'Multidisciplinary cancer diagnosis, oncosurgery & support.',
      description:
        'Compassionate cancer screening, biopsy & histopathology coordination, surgical oncology procedures, chemotherapy day-care, and palliative pain management.',
      treatments: [
        'Early Cancer Screening & Biopsy',
        'Surgical Oncology (GI, Breast, Head & Neck)',
        'Chemotherapy & Day-Care Infusion',
        'Palliative & Supportive Oncology Care',
      ],
    },
    mr: {
      name: 'ऑन्कॉलॉजी / कर्करोग उपचार',
      category: 'सुपर-स्पेशालिटी',
      tagline: 'कर्करोग निदान, ऑन्कोसर्जरी व केमोथेरपी डे-केअर सेवा.',
      description:
        'लवकर कर्करोग तपासणी, बायोप्सी, कर्करोग शस्त्रक्रिया, केमोथेरपी डे-केअर आणि वेदनाशमन सहाय्यक उपचार.',
      treatments: [
        'कर्करोग पूर्व-तपासणी व बायोप्सी',
        'ऑन्कोसर्जरी (स्तन, पोटाचा व डोके-मान कर्करोग)',
        'केमोथेरपी व डे-केअर इन्फ्युजन',
        'सहाय्यक व वेदना व्यवस्थापन सेवा',
      ],
    },
    kn: {
      name: 'ಆಂಕಾಲಜಿ / ಕ್ಯಾನ್ಸರ್ ಆರೈಕೆ',
      category: 'ಸೂಪರ್-ಸ್ಪೆಷಾಲಿಟಿ',
      tagline: 'ಬಹು-ವಿಭಾಗೀಯ ಕ್ಯಾನ್ಸರ್ ಪತ್ತೆ, ಆಂಕೋಸರ್ಜರಿ ಮತ್ತು ಆರೈಕೆ.',
      description:
        'ಆರಂಭಿಕ ಕ್ಯಾನ್ಸರ್ ತಪಾಸಣೆ, ಬಯಾಪ್ಸಿ, ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆಂಕಾಲಜಿ, ಕೀಮೋಥೆರಪಿ ಡೇ-ಕೇರ್ ಮತ್ತು ಸಹಾಯಕ ನೋವು ನಿರ್ವಹಣೆ.',
      treatments: [
        'ಆರಂಭಿಕ ಕ್ಯಾನ್ಸರ್ ತಪಾಸಣೆ ಮತ್ತು ಬಯಾಪ್ಸಿ',
        'ಸರ್ಜಿಕಲ್ ಆಂಕಾಲಜಿ (ಸ್ತನ, ಜಠರ, ತಲೆ-ಕುತ್ತಿಗೆ)',
        'ಕೀಮೋಥೆರಪಿ ಮತ್ತು ಡೇ-ಕೇರ್ ಸೇವೆ',
        'ಉಪಶಾಮಕ ಮತ್ತು ಸಹಾಯಕ ಕ್ಯಾನ್ಸರ್ ಆರೈಕೆ',
      ],
    },
  },
  {
    id: 'plastic-reconstructive-surgery',
    categoryKey: 'Surgical',
    icon: 'Sparkles',
    image: '/images/specialties/plastic-reconstructive-surgery.jpg',
    featured: false,
    en: {
      name: 'Plastic & Reconstructive Surgery',
      category: 'Surgical',
      tagline: 'Trauma reconstruction, burn care & microvascular surgery.',
      description:
        'Specialized reconstructive procedures for complex accident wounds, hand injuries, diabetic foot reconstruction, scar revision, and burn management.',
      treatments: [
        'Post-Trauma & Faciomaxillary Reconstruction',
        'Tendon, Nerve & Hand Microsurgery',
        'Diabetic Foot & Chronic Wound Salvage',
        'Scar Revision & Aesthetic Procedures',
      ],
    },
    mr: {
      name: 'प्लॅस्टिक व रिकन्स्ट्रक्टिव्ह सर्जरी',
      category: 'सर्जिकल',
      tagline: 'अपघात पुनर्रचना, भाजलेले उपचार व मायक्रोव्हॅस्क्युलर सर्जरी.',
      description:
        'अपघातातील गंभीर जखमा, हाताच्या नसा व टेंडनची दुरुस्ती, डायबेटिक फूट जखमा व भाजलेल्या रुग्णांवर विशेष शस्त्रक्रिया.',
      treatments: [
        'अपघात व चेहऱ्याची पुनर्रचना शस्त्रक्रिया',
        'हात, नसा व टेंडन मायक्रोसर्जरी',
        'डायबेटिक फूट व जुन्या जखमांचे उपचार',
        'व्रण सुधारणा (स्कार रिव्हिजन) शस्त्रक्रिया',
      ],
    },
    kn: {
      name: 'ಪ್ಲಾಸ್ಟಿಕ್ ಮತ್ತು ಪುನರ್ನಿರ್ಮಾಣ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
      category: 'ಸರ್ಜಿಕಲ್',
      tagline: 'ಟ್ರಾಮಾ ಪುನರ್ನಿರ್ಮಾಣ, ಸುಟ್ಟ ಗಾಯ ಮತ್ತು ಮೈಕ್ರೋಸರ್ಜರಿ.',
      description:
        'ಸಂಕೀರ್ಣ ಅಪಘಾತ ಗಾಯಗಳು, ಕೈ ಗಾಯಗಳು, ಮಧುಮೇಹ ಪಾದದ ಚಿಕಿತ್ಸೆ, ಗಾಯದ ಗುರುತು ಸರಿಪಡಿಸುವಿಕೆ ಮತ್ತು ಸುಟ್ಟ ಗಾಯಗಳ ಆರೈಕೆ.',
      treatments: [
        'ಅಪಘಾತ ನಂತರದ ಮುಖ ಮತ್ತು ಅಂಗಾಂಶ ಪುನರ್ನಿರ್ಮಾಣ',
        'ಟೆಂಡನ್, ನರ ಮತ್ತು ಕೈ ಮೈಕ್ರೋಸರ್ಜರಿ',
        'ಡಯಾಬಿಟಿಕ್ ಫುಟ್ ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ಗಾಯ ಚಿಕಿತ್ಸೆ',
        'ಗಾಯದ ಗುರುತು ಸರಿಪಡಿಸುವಿಕೆ',
      ],
    },
  },
  {
    id: 'obstetrics-gynecology',
    categoryKey: 'Surgical',
    icon: 'Baby',
    image: '/images/specialties/obstetrics-gynecology.jpg',
    featured: false,
    en: {
      name: 'Obstetrics & Gynecology',
      category: 'Surgical',
      tagline: 'Safe maternity care, high-risk pregnancy & gynecological surgery.',
      description:
        'Complete women’s health services spanning antenatal care, painless delivery, high-risk obstetrics, laparoscopic hysterectomy, and PCOS/infertility guidance.',
      treatments: [
        'Normal & Cesarean Deliveries',
        'High-Risk Pregnancy Monitoring',
        'Laparoscopic Hysterectomy & Fibroid Removal',
        'Adolescent, PCOS & Menopause Clinic',
      ],
    },
    mr: {
      name: 'स्त्रीरोग व प्रसूतीशास्त्र',
      category: 'सर्जिकल',
      tagline: 'सुरक्षित प्रसूती, हाय-रिस्क गर्भधारणा व स्त्रीरोग शस्त्रक्रिया.',
      description:
        'गर्भधारणा तपासणी, वेदनारहित प्रसूती, जोखमीची प्रसूती, दुर्बिणीद्वारे गर्भाशय शस्त्रक्रिया आणि PCOS मार्गदर्शन.',
      treatments: [
        'नैसर्गिक व सिझेरियन प्रसूती',
        'हाय-रिस्क गर्भधारणा देखरेख',
        'लॅपरोस्कोपिक गर्भाशय व गाठींची शस्त्रक्रिया',
        'PCOS, किशोरवयीन व रजोनिवृत्ती समुपदेशन',
      ],
    },
    kn: {
      name: 'ಪ್ರಸೂತಿ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ಶಾಸ್ತ್ರ',
      category: 'ಸರ್ಜಿಕಲ್',
      tagline: 'ಸುರಕ್ಷಿತ ಹೆರಿಗೆ, ಅಪಾಯಕಾರಿ ಗರ್ಭಧಾರಣೆ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
      description:
        'ಗರ್ಭಾವಸ್ಥೆಯ ಆರೈಕೆ, ನೋವುರಹಿತ ಹೆರಿಗೆ, ಹೈ-ರಿಸ್ಕ್ ಪ್ರಸೂತಿ, ಲ್ಯಾಪರೋಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು PCOS ಚಿಕಿತ್ಸೆ.',
      treatments: [
        'ಸಾಮಾನ್ಯ ಮತ್ತು ಸಿಸೇರಿಯನ್ ಹೆರಿಗೆಗಳು',
        'ಅಪಾಯಕಾರಿ ಗರ್ಭಧಾರಣೆ ಮೇಲ್ವಿಚಾರಣೆ',
        'ಲ್ಯಾಪರೋಸ್ಕೋಪಿಕ್ ಗರ್ಭಕೋಶ ಮತ್ತು ಫೈಬ್ರಾಯ್ಡ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'PCOS ಮತ್ತು ಮಹಿಳೆಯರ ಆರೋಗ್ಯ ಚಿಕಿತ್ಸಾಲಯ',
      ],
    },
  },
  {
    id: 'ent',
    categoryKey: 'Surgical',
    icon: 'Ear',
    image: '/images/specialties/ent.jpg',
    featured: false,
    en: {
      name: 'ENT (Ear, Nose & Throat)',
      category: 'Surgical',
      tagline: 'Microscopic ear surgery, endoscopic sinus & airway care.',
      description:
        'Diagnosis and surgical treatment for sinusitis, hearing loss, tonsillitis, vertigo, voice disorders, and emergency foreign body removal.',
      treatments: [
        'Functional Endoscopic Sinus Surgery (FESS)',
        'Microscopic Ear & Tympanoplasty Surgery',
        'Tonsillectomy & Adenoidectomy',
        'Vertigo, Allergy & Hearing Evaluation',
      ],
    },
    mr: {
      name: 'ENT (कान, नाक व घसा)',
      category: 'सर्जिकल',
      tagline: 'मायक्रोस्कोपिक कान शस्त्रक्रिया, एंडोस्कोपिक सायनस उपचार.',
      description:
        'सायनस, ऐकू न येणे, टॉन्सिल्स, चक्कर येणे, आवाजाचे विकार व नाक-कानातील अडकलेल्या वस्तूंवर अचूक उपचार.',
      treatments: [
        'एंडोस्कोपिक सायनस शस्त्रक्रिया (FESS)',
        'मायक्रोस्कोपिक कान व पडदा शस्त्रक्रिया',
        'टॉन्सिल्स व अ‍ॅडिनॉइड शस्त्रक्रिया',
        'चक्कर, अ‍ॅलर्जी व श्रवण तपासणी',
      ],
    },
    kn: {
      name: 'ENT (ಕಿವಿ, ಮೂಗು ಮತ್ತು ಗಂಟಲು)',
      category: 'ಸರ್ಜಿಕಲ್',
      tagline: 'ಮೈಕ್ರೋಸ್ಕೋಪಿಕ್ ಕಿವಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಎಂಡೋಸ್ಕೋಪಿಕ್ ಸೈನಸ್ ಆರೈಕೆ.',
      description:
        'ಸೈನಸೈಟಿಸ್, ಕಿವುಡುತನ, ಟಾನ್ಸಿಲ್, ತಲೆಸುತ್ತು ಮತ್ತು ಧ್ವನಿ ಸಮಸ್ಯೆಗಳಿಗೆ ಆಧುನಿಕ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
      treatments: [
        'ಎಂಡೋಸ್ಕೋಪಿಕ್ ಸೈನಸ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ (FESS)',
        'ಮೈಕ್ರೋಸ್ಕೋಪಿಕ್ ಕಿವಿ ಮತ್ತು ಟಿಂಪನೋಪ್ಲಾಸ್ಟಿ',
        'ಟಾನ್ಸಿಲೆಕ್ಟಮಿ ಮತ್ತು ಅಡಿನಾಯ್ಡ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ತಲೆಸುತ್ತು, ಅಲರ್ಜಿ ಮತ್ತು ಶ್ರವಣ ಪರೀಕ್ಷೆ',
      ],
    },
  },
  {
    id: 'dental-maxillofacial',
    categoryKey: 'Surgical',
    icon: 'Smile',
    image: '/images/specialties/dental-maxillofacial.jpg',
    featured: false,
    en: {
      name: 'Dental & Maxillofacial Care',
      category: 'Surgical',
      tagline: 'Jaw trauma fixation, oral surgery & restorative dentistry.',
      description:
        'Specialized maxillofacial trauma management, impacted wisdom tooth surgery, root canal treatments, and dental rehabilitation.',
      treatments: [
        'Facial & Jaw Fracture Fixation',
        'Impacted Wisdom Tooth & Oral Surgery',
        'Root Canal, Crowns & Prosthodontics',
        'TMJ & Oral Lesion Management',
      ],
    },
    mr: {
      name: 'दंत व मॅक्सिलोफेशियल केअर',
      category: 'सर्जिकल',
      tagline: 'जबड्याचे फ्रॅक्चर, मुख शस्त्रक्रिया व दंत उपचार.',
      description:
        'अपघातातील चेहरा व जबड्याचे फ्रॅक्चर, अक्कलदाढेची शस्त्रक्रिया, रूट कॅनाल आणि दंत पुनर्रचना उपचार.',
      treatments: [
        'चेहरा व जबडा फ्रॅक्चर फिक्सेशन',
        'अक्कलदाढ व मुख शस्त्रक्रिया',
        'रूट कॅनाल, क्राऊन व दंत उपचार',
        'TMJ व तोंडातील विकार उपचार',
      ],
    },
    kn: {
      name: 'ದಂತ ಮತ್ತು ಮ್ಯಾಕ್ಸಿಲೋಫೇಶಿಯಲ್ ಆರೈಕೆ',
      category: 'ಸರ್ಜಿಕಲ್',
      tagline: 'ದವಡೆ ಟ್ರಾಮಾ ಚಿಕಿತ್ಸೆ, ಬಾಯಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ದಂತ ಚಿಕಿತ್ಸೆ.',
      description:
        'ಮುಖ ಮತ್ತು ದವಡೆ ಮೂಳೆ ಮುರಿತ ಚಿಕಿತ್ಸೆ, ಬುದ್ಧಿ ಹಲ್ಲು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ರೂಟ್ ಕೆನಾಲ್ ಮತ್ತು ಆಧುನಿಕ ದಂತ ಆರೈಕೆ.',
      treatments: [
        'ಮುಖ ಮತ್ತು ದವಡೆ ಮುರಿತ ಸ್ಥಿರೀಕರಣ',
        'ಬುದ್ಧಿ ಹಲ್ಲು ಮತ್ತು ಬಾಯಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
        'ರೂಟ್ ಕೆನಾಲ್ ಮತ್ತು ಕ್ರೌನ್ ಚಿಕಿತ್ಸೆ',
        'TMJ ಮತ್ತು ಬಾಯಿ ಗಾಯಗಳ ಆರೈಕೆ',
      ],
    },
  },
];

export function getSpecialtyCategories(lang = 'en') {
  return categoryLabels[lang] || categoryLabels.en;
}

export function getSpecialties(lang = 'en') {
  return baseSpecialties.map((item) => {
    const loc = item[lang] || item.en;
    return {
      id: item.id,
      categoryKey: item.categoryKey,
      icon: item.icon,
      image: item.image,
      featured: item.featured,
      ...loc,
    };
  });
}

export const specialtyCategories = ['All', 'Medical', 'Surgical', 'Super-Speciality'];
export const specialties = getSpecialties('en');
