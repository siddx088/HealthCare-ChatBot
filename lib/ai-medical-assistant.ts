import { medicalKnowledge, generalHealthTopics, emergencyKeywords, MedicalCondition } from './medical-knowledge'

export class MedicalAIAssistant {
  private static findBestMatch(input: string, conditions: Record<string, MedicalCondition>): string | null {
    const normalizedInput = input.toLowerCase()
    
    // Check for exact matches first
    for (const [condition, data] of Object.entries(conditions)) {
      if (normalizedInput.includes(condition.replace('_', ' '))) {
        return condition
      }
      
      // Check symptoms
      for (const symptom of data.symptoms) {
        if (normalizedInput.includes(symptom)) {
          return condition
        }
      }
    }
    
    return null
  }

  private static checkForEmergency(input: string): boolean {
    const normalizedInput = input.toLowerCase()
    return emergencyKeywords.some(keyword => normalizedInput.includes(keyword))
  }

  private static generateConditionResponse(condition: string, data: MedicalCondition): string {
    const conditionName = condition.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())
    
    let response = `I understand you're experiencing symptoms related to ${conditionName}. Let me provide you with comprehensive information:\n\n`
    
    response += `**Common Causes:**\n`
    data.causes.forEach(cause => {
      response += `• ${cause.charAt(0).toUpperCase() + cause.slice(1)}\n`
    })
    
    response += `\n**Recommended Treatments & Self-Care:**\n`
    data.treatments.forEach(treatment => {
      response += `• ${treatment}\n`
    })
    
    response += `\n**When to See a Doctor:**\n`
    data.whenToSeeDoctor.forEach(reason => {
      response += `• ${reason}\n`
    })
    
    if (data.emergencySignals.length > 0) {
      response += `\n**⚠️ Seek Emergency Care Immediately if you experience:**\n`
      data.emergencySignals.forEach(signal => {
        response += `• ${signal}\n`
      })
    }
    
    response += `\n💡 **Remember:** This information is for educational purposes only. Always consult with a healthcare professional for personalized medical advice and proper diagnosis.`
    
    return response
  }

  private static generateEmergencyResponse(): string {
    return `🚨 **EMERGENCY SITUATION DETECTED** 🚨\n\nBased on your symptoms, this could be a medical emergency. Please:\n\n**IMMEDIATE ACTIONS:**\n• Call 911 (US) or your local emergency number immediately\n• If someone is with you, have them call while you focus on the person in need\n• Stay calm and follow emergency dispatcher instructions\n• Do not drive yourself to the hospital if possible\n\n**While waiting for help:**\n• Stay with the person and monitor their condition\n• Keep them comfortable and calm\n• Do not give food, water, or medications unless instructed\n• Be prepared to provide CPR if trained and necessary\n\n**Important:** Do not delay seeking emergency medical care. Time can be critical in emergency situations.\n\n🏥 **Emergency Services:** 911\n☎️ **Poison Control:** 1-800-222-1222\n💬 **Crisis Text Line:** Text HOME to 741741`
  }

  private static generateGeneralHealthResponse(topic: string): string {
    const topicData = generalHealthTopics[topic as keyof typeof generalHealthTopics]
    if (!topicData) return ''
    
    const topicName = topic.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())
    
    let response = `Here's comprehensive information about ${topicName}:\n\n`
    topicData.advice.forEach(advice => {
      response += `• ${advice}\n`
    })
    
    return response
  }

  private static generateSymptomCheckerResponse(input: string): string {
    const symptoms = [
      'headache', 'fever', 'cough', 'sore throat', 'nausea', 'fatigue', 
      'dizziness', 'chest pain', 'shortness of breath', 'abdominal pain',
      'back pain', 'joint pain', 'skin rash', 'vision problems'
    ]
    
    const foundSymptoms = symptoms.filter(symptom => 
      input.toLowerCase().includes(symptom.replace('_', ' '))
    )
    
    if (foundSymptoms.length === 0) {
      return `I'd be happy to help you understand your symptoms better. Could you please describe what you're experiencing in more detail? For example:\n\n• What specific symptoms are you having?\n• When did they start?\n• How severe are they on a scale of 1-10?\n• Have you tried any treatments?\n\nThis information will help me provide more targeted guidance.`
    }
    
    let response = `Based on the symptoms you've mentioned (${foundSymptoms.join(', ')}), here are some general considerations:\n\n`
    
    foundSymptoms.forEach(symptom => {
      const condition = this.findBestMatch(symptom, medicalKnowledge)
      if (condition) {
        const data = medicalKnowledge[condition]
        response += `**For ${symptom}:**\n`
        response += `• Possible causes: ${data.causes.slice(0, 3).join(', ')}\n`
        response += `• Consider: ${data.treatments.slice(0, 2).join(', ')}\n\n`
      }
    })
    
    response += `**Important:** Multiple symptoms can indicate various conditions. Please consult a healthcare provider for proper evaluation and diagnosis, especially if symptoms are severe or persistent.`
    
    return response
  }

  public static generateResponse(userInput: string): string {
    const input = userInput.toLowerCase().trim()
    
    // Check for emergency situations first
    if (this.checkForEmergency(input)) {
      return this.generateEmergencyResponse()
    }
    
    // Handle greetings and basic interactions
    if (input.match(/^(hi|hello|hey|good morning|good afternoon|good evening)/)) {
      return `Hello! I'm HealthBot, your AI healthcare assistant. I'm here to help you with:\n\n• Symptom information and guidance\n• General health advice\n• When to seek medical care\n• Wellness and prevention tips\n• Finding healthcare resources\n\nWhat health concern can I help you with today?`
    }
    
    // Handle thank you messages
    if (input.includes('thank') || input.includes('thanks')) {
      return `You're very welcome! I'm glad I could help. Remember, I'm here 24/7 if you have any other health questions or concerns. Take care of yourself! 🌟\n\n**Quick reminder:** Always consult healthcare professionals for serious concerns or if symptoms persist.`
    }
    
    // Handle doctor/appointment requests
    if (input.includes('doctor') || input.includes('appointment') || input.includes('find') && input.includes('physician')) {
      return `I can help you understand when and how to seek medical care:\n\n**Finding Healthcare Providers:**\n• Use your insurance provider's website to find in-network doctors\n• Ask for referrals from friends, family, or current healthcare providers\n• Check online reviews and credentials\n• Consider telehealth options for non-emergency consultations\n\n**Types of Care:**\n• **Primary Care:** Regular check-ups, preventive care, common illnesses\n• **Urgent Care:** Same-day care for non-life-threatening issues\n• **Emergency Room:** Life-threatening emergencies only\n• **Specialists:** Specific conditions requiring specialized care\n\n**Before Your Appointment:**\n• List your symptoms and when they started\n• Bring current medications and medical history\n• Prepare questions you want to ask\n• Bring insurance information\n\nWould you like help determining what type of care might be appropriate for your situation?`
    }
    
    // Handle medication questions
    if (input.includes('medication') || input.includes('medicine') || input.includes('drug') || input.includes('pill')) {
      return `I can provide general information about medications, but please remember that medication advice should always come from healthcare professionals.\n\n**General Medication Safety:**\n• Always follow prescribed dosages and timing\n• Read labels carefully and check for interactions\n• Store medications properly (temperature, humidity)\n• Don't share prescription medications\n• Keep an updated list of all medications\n\n**Common Over-the-Counter Options:**\n• **Pain/Fever:** Acetaminophen, Ibuprofen, Aspirin\n• **Allergies:** Antihistamines (Benadryl, Claritin, Zyrtec)\n• **Cough/Cold:** Dextromethorphan, Guaifenesin\n• **Stomach:** Antacids, Anti-diarrheal medications\n\n**When to Consult a Pharmacist or Doctor:**\n• Questions about drug interactions\n• Side effects or adverse reactions\n• Dosage questions\n• Choosing between medication options\n\n⚠️ **Important:** Never stop prescription medications without consulting your doctor first.`
    }
    
    // Handle mental health topics
    if (input.includes('stress') || input.includes('anxiety') || input.includes('depression') || input.includes('mental health')) {
      return `Mental health is just as important as physical health. Here's comprehensive support information:\n\n**Immediate Coping Strategies:**\n• Practice deep breathing (4-7-8 technique)\n• Try progressive muscle relaxation\n• Use grounding techniques (5-4-3-2-1 method)\n• Take a walk or do light exercise\n• Connect with supportive friends or family\n\n**Long-term Mental Health Support:**\n• Regular exercise and healthy diet\n• Adequate sleep (7-9 hours)\n• Mindfulness or meditation practice\n• Journaling or creative expression\n• Professional therapy or counseling\n\n**When to Seek Professional Help:**\n• Symptoms interfere with daily life\n• Feelings of hopelessness persist\n• Difficulty functioning at work or home\n• Thoughts of self-harm\n\n**Crisis Resources:**\n• **National Suicide Prevention Lifeline:** 988\n• **Crisis Text Line:** Text HOME to 741741\n• **SAMHSA National Helpline:** 1-800-662-4357\n\n🤗 Remember: Seeking help is a sign of strength, not weakness. You don't have to face mental health challenges alone.`
    }
    
    // Handle nutrition and diet questions
    if (input.includes('diet') || input.includes('nutrition') || input.includes('food') || input.includes('eating')) {
      return this.generateGeneralHealthResponse('nutrition') + 
        `\n\n**Specific Dietary Considerations:**\n• **Weight Management:** Focus on portion control and balanced meals\n• **Heart Health:** Limit saturated fats, increase omega-3s\n• **Diabetes:** Monitor carbohydrates and blood sugar\n• **Digestive Health:** Include fiber-rich foods and probiotics\n\n**Meal Planning Tips:**\n• Plan meals ahead of time\n• Keep healthy snacks available\n• Read nutrition labels\n• Cook at home when possible\n• Stay consistent with meal timing\n\n💡 **Consider consulting a registered dietitian for personalized nutrition advice.**`
    }
    
    // Handle exercise and fitness questions
    if (input.includes('exercise') || input.includes('fitness') || input.includes('workout') || input.includes('physical activity')) {
      return this.generateGeneralHealthResponse('exercise') + 
        `\n\n**Getting Started Safely:**\n• Consult your doctor before starting new exercise programs\n• Start with low-impact activities if you're a beginner\n• Warm up before and cool down after exercise\n• Stay hydrated during workouts\n• Listen to your body and rest when needed\n\n**Types of Exercise:**\n• **Cardio:** Walking, swimming, cycling, dancing\n• **Strength:** Weight lifting, resistance bands, bodyweight exercises\n• **Flexibility:** Yoga, stretching, tai chi\n• **Balance:** Yoga, pilates, balance exercises\n\n🏃‍♀️ **Remember:** Any movement is better than none. Find activities you enjoy!`
    }
    
    // Handle symptom checker requests
    if (input.includes('symptom') || input.includes('check') || input.includes('what') && (input.includes('wrong') || input.includes('have'))) {
      return this.generateSymptomCheckerResponse(input)
    }
    
    // Try to match specific medical conditions
    const matchedCondition = this.findBestMatch(input, medicalKnowledge)
    if (matchedCondition) {
      return this.generateConditionResponse(matchedCondition, medicalKnowledge[matchedCondition])
    }
    
    // Handle general health topics
    for (const [topic, data] of Object.entries(generalHealthTopics)) {
      if (input.includes(topic.replace('_', ' '))) {
        return this.generateGeneralHealthResponse(topic)
      }
    }
    
    // Default comprehensive response
    return `Thank you for reaching out! I'm here to help with your health concerns. I can assist you with:\n\n**🔍 Symptom Information:**\n• Common conditions and their symptoms\n• Self-care recommendations\n• When to seek medical attention\n\n**🏥 Healthcare Guidance:**\n• Finding doctors and specialists\n• Understanding different types of medical care\n• Preparing for medical appointments\n\n**💊 General Health Topics:**\n• Nutrition and diet advice\n• Exercise and fitness guidance\n• Mental health support\n• Preventive care information\n\n**📞 Emergency Resources:**\n• When to call 911\n• Crisis support hotlines\n• Urgent vs. emergency care\n\nCould you please tell me more specifically what health concern or question you have? The more details you provide, the better I can assist you.\n\n💡 **Remember:** I provide general health information only. Always consult healthcare professionals for personalized medical advice and diagnosis.`
  }
}