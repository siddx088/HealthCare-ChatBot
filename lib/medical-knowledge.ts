// Comprehensive Medical Knowledge Base for HealthBot

export interface MedicalCondition {
  symptoms: string[]
  causes: string[]
  treatments: string[]
  whenToSeeDoctor: string[]
  emergencySignals: string[]
}

export const medicalKnowledge: Record<string, MedicalCondition> = {
  headache: {
    symptoms: ['head pain', 'pressure', 'throbbing', 'tension', 'migraine'],
    causes: ['stress', 'dehydration', 'lack of sleep', 'eye strain', 'sinus issues', 'hormonal changes'],
    treatments: [
      'Stay hydrated - drink plenty of water',
      'Rest in a quiet, dark room',
      'Apply cold or warm compress to head/neck',
      'Practice relaxation techniques',
      'Over-the-counter pain relievers (acetaminophen, ibuprofen)',
      'Gentle neck and shoulder stretches'
    ],
    whenToSeeDoctor: [
      'Headaches become more frequent or severe',
      'Pattern of headaches changes',
      'Headaches interfere with daily activities',
      'Over-the-counter medications don\'t help'
    ],
    emergencySignals: [
      'Sudden, severe headache (worst of your life)',
      'Headache with fever, stiff neck, confusion',
      'Headache with vision changes or weakness',
      'Headache after head injury'
    ]
  },

  fever: {
    symptoms: ['high temperature', 'chills', 'sweating', 'body aches', 'fatigue'],
    causes: ['viral infection', 'bacterial infection', 'immune response', 'medication reaction'],
    treatments: [
      'Rest and get plenty of sleep',
      'Stay hydrated with water, clear broths, or electrolyte solutions',
      'Take acetaminophen or ibuprofen as directed',
      'Use cool compresses on forehead',
      'Wear light, breathable clothing',
      'Take lukewarm baths or showers'
    ],
    whenToSeeDoctor: [
      'Fever lasts more than 3 days',
      'Temperature exceeds 103°F (39.4°C)',
      'Severe symptoms accompany fever',
      'Signs of dehydration appear'
    ],
    emergencySignals: [
      'Difficulty breathing or chest pain',
      'Severe headache with neck stiffness',
      'Confusion or altered mental state',
      'Persistent vomiting',
      'Signs of severe dehydration'
    ]
  },

  cough: {
    symptoms: ['persistent coughing', 'throat irritation', 'mucus production', 'chest discomfort'],
    causes: ['viral infection', 'allergies', 'asthma', 'acid reflux', 'environmental irritants'],
    treatments: [
      'Stay hydrated with warm liquids (tea, broth, warm water)',
      'Use a humidifier or breathe steam from hot shower',
      'Honey can soothe throat irritation (not for children under 1 year)',
      'Throat lozenges or hard candies',
      'Elevate your head while sleeping',
      'Avoid smoke and other irritants'
    ],
    whenToSeeDoctor: [
      'Cough persists beyond 2-3 weeks',
      'Coughing up blood or thick, colored mucus',
      'Cough interferes with sleep or daily activities',
      'Accompanied by high fever or weight loss'
    ],
    emergencySignals: [
      'Difficulty breathing or shortness of breath',
      'Coughing up significant amounts of blood',
      'High fever with severe cough',
      'Chest pain with coughing'
    ]
  },

  stomachache: {
    symptoms: ['abdominal pain', 'nausea', 'bloating', 'cramping', 'indigestion'],
    causes: ['food poisoning', 'indigestion', 'stress', 'viral gastroenteritis', 'dietary issues'],
    treatments: [
      'Rest and avoid solid foods temporarily',
      'Stay hydrated with clear fluids',
      'Try the BRAT diet (bananas, rice, applesauce, toast)',
      'Apply heat pad to abdomen for comfort',
      'Avoid dairy, caffeine, and fatty foods',
      'Consider probiotics for digestive health'
    ],
    whenToSeeDoctor: [
      'Severe or persistent abdominal pain',
      'Pain accompanied by fever',
      'Vomiting that prevents keeping fluids down',
      'Signs of dehydration'
    ],
    emergencySignals: [
      'Severe, sudden abdominal pain',
      'Pain with fever and vomiting',
      'Blood in vomit or stool',
      'Signs of appendicitis (pain starting near navel, moving to lower right)'
    ]
  },

  sore_throat: {
    symptoms: ['throat pain', 'difficulty swallowing', 'scratchy feeling', 'swollen glands'],
    causes: ['viral infection', 'bacterial infection (strep)', 'allergies', 'dry air', 'acid reflux'],
    treatments: [
      'Gargle with warm salt water',
      'Stay hydrated with warm liquids',
      'Use throat lozenges or hard candies',
      'Humidify the air in your room',
      'Rest your voice',
      'Over-the-counter pain relievers'
    ],
    whenToSeeDoctor: [
      'Severe throat pain lasting more than a few days',
      'Difficulty swallowing or breathing',
      'High fever with sore throat',
      'White patches or pus on tonsils'
    ],
    emergencySignals: [
      'Difficulty breathing or swallowing',
      'Drooling due to inability to swallow',
      'High fever with severe throat pain',
      'Muffled voice or difficulty speaking'
    ]
  },

  back_pain: {
    symptoms: ['lower back pain', 'upper back pain', 'muscle stiffness', 'limited mobility'],
    causes: ['muscle strain', 'poor posture', 'herniated disc', 'arthritis', 'stress'],
    treatments: [
      'Apply ice for first 24-48 hours, then heat',
      'Gentle stretching and movement',
      'Over-the-counter anti-inflammatory medications',
      'Maintain good posture',
      'Sleep on a firm mattress',
      'Avoid prolonged bed rest'
    ],
    whenToSeeDoctor: [
      'Pain persists beyond a few days',
      'Pain radiates down legs',
      'Numbness or tingling in legs',
      'Pain interferes with daily activities'
    ],
    emergencySignals: [
      'Loss of bladder or bowel control',
      'Severe weakness in legs',
      'Pain after significant injury',
      'Fever with back pain'
    ]
  },

  anxiety: {
    symptoms: ['worry', 'nervousness', 'restlessness', 'rapid heartbeat', 'sweating'],
    causes: ['stress', 'genetics', 'brain chemistry', 'life events', 'medical conditions'],
    treatments: [
      'Practice deep breathing exercises',
      'Try meditation or mindfulness',
      'Regular physical exercise',
      'Maintain a healthy sleep schedule',
      'Limit caffeine and alcohol',
      'Connect with supportive friends and family'
    ],
    whenToSeeDoctor: [
      'Anxiety interferes with daily life',
      'Physical symptoms are severe',
      'Panic attacks occur frequently',
      'Avoiding normal activities due to anxiety'
    ],
    emergencySignals: [
      'Thoughts of self-harm',
      'Severe panic attacks',
      'Complete inability to function',
      'Chest pain with anxiety (rule out heart issues)'
    ]
  },

  insomnia: {
    symptoms: ['difficulty falling asleep', 'frequent waking', 'early morning awakening', 'fatigue'],
    causes: ['stress', 'anxiety', 'poor sleep habits', 'medical conditions', 'medications'],
    treatments: [
      'Maintain consistent sleep schedule',
      'Create relaxing bedtime routine',
      'Keep bedroom cool, dark, and quiet',
      'Avoid screens before bedtime',
      'Limit caffeine and large meals before sleep',
      'Try relaxation techniques'
    ],
    whenToSeeDoctor: [
      'Insomnia lasts more than a few weeks',
      'Daytime fatigue affects daily activities',
      'Sleep problems worsen despite good sleep hygiene',
      'Snoring or breathing problems during sleep'
    ],
    emergencySignals: [
      'Severe daytime impairment',
      'Thoughts of self-harm due to sleep deprivation',
      'Signs of sleep apnea',
      'Extreme fatigue affecting safety'
    ]
  },

  allergies: {
    symptoms: ['sneezing', 'runny nose', 'itchy eyes', 'congestion', 'skin rash'],
    causes: ['pollen', 'dust mites', 'pet dander', 'food allergens', 'environmental triggers'],
    treatments: [
      'Avoid known allergens when possible',
      'Use air purifiers and keep windows closed',
      'Wash bedding in hot water weekly',
      'Shower after being outdoors',
      'Over-the-counter antihistamines',
      'Nasal saline rinses'
    ],
    whenToSeeDoctor: [
      'Symptoms interfere with daily activities',
      'Over-the-counter medications don\'t help',
      'Symptoms worsen or new symptoms develop',
      'Suspected food allergies'
    ],
    emergencySignals: [
      'Difficulty breathing or wheezing',
      'Swelling of face, lips, or throat',
      'Severe whole-body reaction',
      'Rapid pulse with allergic reaction'
    ]
  }
}

export const generalHealthTopics = {
  nutrition: {
    advice: [
      'Eat a balanced diet with fruits, vegetables, whole grains, and lean proteins',
      'Stay hydrated by drinking 8-10 glasses of water daily',
      'Limit processed foods, sugar, and excessive salt',
      'Consider portion control and mindful eating',
      'Include healthy fats like omega-3 fatty acids'
    ]
  },
  exercise: {
    advice: [
      'Aim for at least 150 minutes of moderate exercise weekly',
      'Include both cardio and strength training',
      'Start slowly and gradually increase intensity',
      'Find activities you enjoy to stay motivated',
      'Listen to your body and rest when needed'
    ]
  },
  mental_health: {
    advice: [
      'Practice stress management techniques',
      'Maintain social connections',
      'Get adequate sleep (7-9 hours for adults)',
      'Consider therapy or counseling when needed',
      'Practice self-care and mindfulness'
    ]
  },
  preventive_care: {
    advice: [
      'Schedule regular check-ups with your healthcare provider',
      'Stay up-to-date with vaccinations',
      'Get recommended screenings based on age and risk factors',
      'Practice good hygiene habits',
      'Know your family medical history'
    ]
  }
}

export const emergencyKeywords = [
  'chest pain', 'heart attack', 'stroke', 'difficulty breathing', 'severe bleeding',
  'unconscious', 'seizure', 'severe allergic reaction', 'poisoning', 'severe burns',
  'broken bone', 'head injury', 'suicide', 'overdose', 'choking'
]