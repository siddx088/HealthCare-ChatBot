# HealthBot API Documentation

## Overview

HealthBot uses a client-side AI system for generating medical responses. This document outlines the internal API structure and how to extend the medical knowledge base.

## Medical AI Assistant API

### `MedicalAIAssistant.generateResponse(userInput: string): string`

The main method for generating AI responses to user health queries.

#### Parameters
- `userInput` (string): The user's health question or concern

#### Returns
- `string`: Formatted medical response with appropriate disclaimers

#### Example Usage
```typescript
import { MedicalAIAssistant } from '@/lib/ai-medical-assistant'

const response = MedicalAIAssistant.generateResponse("I have a headache")
console.log(response)
```

## Medical Knowledge Base Structure

### Condition Interface
```typescript
interface MedicalCondition {
  symptoms: string[]        // Related symptoms and keywords
  causes: string[]         // Common causes
  treatments: string[]     // Self-care recommendations
  whenToSeeDoctor: string[] // When professional care is needed
  emergencySignals: string[] // Emergency warning signs
}
```

### Adding New Medical Conditions

1. **Add to Medical Knowledge Base**
```typescript
// In lib/medical-knowledge.ts
export const medicalKnowledge: Record<string, MedicalCondition> = {
  new_condition: {
    symptoms: ['symptom1', 'symptom2'],
    causes: ['cause1', 'cause2'],
    treatments: ['treatment1', 'treatment2'],
    whenToSeeDoctor: ['reason1', 'reason2'],
    emergencySignals: ['emergency1', 'emergency2']
  }
}
```

2. **Update Emergency Keywords** (if applicable)
```typescript
export const emergencyKeywords = [
  'existing keywords...',
  'new emergency keyword'
]
```

## Response Types

### Standard Medical Response
```
**Common Causes:**
• Cause 1
• Cause 2

**Recommended Treatments & Self-Care:**
• Treatment 1
• Treatment 2

**When to See a Doctor:**
• Reason 1
• Reason 2

**⚠️ Seek Emergency Care Immediately if you experience:**
• Emergency sign 1
• Emergency sign 2

💡 **Remember:** This information is for educational purposes only...
```

### Emergency Response
```
🚨 **EMERGENCY SITUATION DETECTED** 🚨

**IMMEDIATE ACTIONS:**
• Call 911 immediately
• Stay calm and follow dispatcher instructions
• Do not drive yourself to hospital

**Emergency Services:** 911
☎️ **Poison Control:** 1-800-222-1222
💬 **Crisis Text Line:** Text HOME to 741741
```

## Extending the AI System

### Adding New Response Categories

1. **Create Response Generator**
```typescript
private static generateCustomResponse(input: string): string {
  // Custom logic here
  return "Custom response"
}
```

2. **Add to Main Response Logic**
```typescript
public static generateResponse(userInput: string): string {
  // Add condition check
  if (input.includes('custom_keyword')) {
    return this.generateCustomResponse(input)
  }
  
  // Existing logic...
}
```

### Medical Content Guidelines

#### ✅ DO:
- Use evidence-based information
- Include appropriate disclaimers
- Provide multiple treatment options
- Explain when to seek professional care
- Add emergency warning signs

#### ❌ DON'T:
- Provide specific medical diagnoses
- Recommend specific medications
- Give personalized medical advice
- Make definitive medical claims
- Ignore emergency situations

## Testing the AI System

### Unit Testing Medical Responses
```typescript
// Example test
describe('Medical AI Assistant', () => {
  test('should provide headache information', () => {
    const response = MedicalAIAssistant.generateResponse('I have a headache')
    expect(response).toContain('headache')
    expect(response).toContain('Stay hydrated')
    expect(response).toContain('consult a healthcare provider')
  })
  
  test('should detect emergency situations', () => {
    const response = MedicalAIAssistant.generateResponse('chest pain')
    expect(response).toContain('EMERGENCY')
    expect(response).toContain('911')
  })
})
```

### Manual Testing Checklist
- [ ] Medical accuracy verified
- [ ] Appropriate disclaimers included
- [ ] Emergency detection works
- [ ] No specific medical advice given
- [ ] Crisis resources are current

## Error Handling

The AI system includes fallback responses for:
- Unrecognized medical conditions
- System errors
- Missing knowledge base entries

```typescript
try {
  return MedicalAIAssistant.generateResponse(userInput)
} catch (error) {
  return "I'm here to help with your health concerns! Could you please provide more details about what you're experiencing?"
}
```

## Performance Considerations

- Responses are generated client-side
- No external API calls required
- Knowledge base is loaded once at startup
- Minimal memory footprint
- Fast response times (<100ms)

## Security Considerations

- No user data is stored or transmitted
- All processing happens client-side
- No external medical APIs used
- Input sanitization for XSS prevention
- No personal health information collected

## Future Enhancements

### Planned Features
- [ ] Symptom severity scoring
- [ ] Multi-language support
- [ ] Integration with health APIs
- [ ] Personalized health tracking
- [ ] Telemedicine integration

### Medical Knowledge Expansion
- [ ] Pediatric conditions
- [ ] Chronic disease management
- [ ] Medication interactions
- [ ] Preventive care guidelines
- [ ] Mental health resources

## Contributing Medical Content

See [CONTRIBUTING.md](../CONTRIBUTING.md) for detailed guidelines on:
- Medical content standards
- Fact-checking requirements
- Source verification
- Review process
- Safety considerations

---

**Note**: This API documentation is for internal development use. The medical knowledge base should only be modified by qualified contributors following proper review processes.