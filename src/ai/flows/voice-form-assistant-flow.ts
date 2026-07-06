'use server';

/**
 * @fileOverview Un asistente de IA conversacional para rellenar el formulario de demanda de vivienda.
 * Permite a los usuarios interactuar vocalmente (a través de texto) para proporcionar sus respuestas
 * a las preguntas del formulario, guiándolos paso a paso y extrayendo la información relevante.
 *
 * - voiceFormAssistant - La función principal que gestiona la conversación y el llenado del formulario.
 * - VoiceFormAssistantInput - El tipo de entrada para la función voiceFormAssistant.
 * - VoiceFormAssistantOutput - El tipo de salida para la función voiceFormAssistant.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// ---------------------------------------------------------------------------------------------------
// 1. Zod Schemas for Form Data and Conversation State
// ---------------------------------------------------------------------------------------------------

const HousingDemandFormSchema = z.object({
  name: z.string().min(1).describe('Nombre completo del usuario.'),
  email: z.string().email().describe('Dirección de correo electrónico del usuario.'),
  phone: z.string().optional().describe('Número de teléfono del usuario.'),
  ageRange: z.enum(['18-24', '25-34', '35-44', '45-54', '55-64', '65+']).describe('Rango de edad del usuario.'),
  preferredLanguage: z.enum(['Español', 'Árabe', 'Francés', 'Inglés', 'Rumano', 'Ucraniano', 'Portugués', 'Otro']).describe('Idioma preferido para recibir información.'),
  currentMunicipality: z.string().min(1).describe('Municipio actual del usuario.'),
  currentProvince: z.string().min(1).describe('Provincia actual del usuario.'),
  desiredLocation: z.string().min(1).describe('Municipio o zona donde el usuario quiere vivir.'),
  operationType: z.enum(['comprar', 'alquilar', 'alquiler con opción a compra', 'cooperativa', 'vivienda asequible', 'no lo sé']).describe('Tipo de operación deseada.'),
  maxRentBudget: z.number().int().positive().optional().describe('Presupuesto mensual máximo si alquila.'),
  maxPurchaseBudget: z.number().int().positive().optional().describe('Presupuesto máximo si compra.'),
  housingType: z.enum(['piso', 'casa', 'chalet', 'ático', 'loft', 'estudio', 'otro']).describe('Tipo de vivienda deseada.'),
  numberOfRooms: z.number().int().min(1).optional().describe('Número de habitaciones deseadas.'),
  numberOfOccupants: z.number().int().min(1).describe('Número de personas que vivirían en la vivienda.'),
  moveInTimeframe: z.enum(['menos de 3 meses', '3-6 meses', '6-12 meses', 'más de 1 año', 'no lo sé']).describe('Plazo deseado para la mudanza.'),
  mainProblem: z.string().describe('Principal problema para acceder a vivienda.'),
  receiveNotifications: z.boolean().describe('Indica si el usuario desea recibir avisos.'),
  gdprConsent: z.boolean().describe('Consentimiento obligatorio para el tratamiento de datos según RGPD. Debe ser "true".'),
});
export type HousingDemandForm = z.infer<typeof HousingDemandFormSchema>;

const VoiceFormAssistantStateSchema = z.object({
  currentFormData: HousingDemandFormSchema.partial().describe('Los datos del formulario recolectados hasta el momento.'),
  lastQuestionAsked: z.string().optional().describe('La última pregunta formulada por el asistente.'),
  nextFieldToAskName: z.string().optional().describe('El nombre del próximo campo a preguntar.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('Historial de la conversación entre el usuario y el asistente.'),
  isComplete: z.boolean().describe('Indica si el formulario está completo.'),
});
export type VoiceFormAssistantState = z.infer<typeof VoiceFormAssistantStateSchema>;

const VoiceFormAssistantInputSchema = z.object({
  userMessage: z.string().optional().describe('El mensaje del usuario (transcrito de voz a texto).'),
  state: VoiceFormAssistantStateSchema.optional().describe('El estado actual de la conversación. Si es nulo, se inicia una nueva conversación.'),
});
export type VoiceFormAssistantInput = z.infer<typeof VoiceFormAssistantInputSchema>;

const VoiceFormAssistantOutputSchema = z.object({
  response: z.string().describe('La respuesta del asistente (próxima pregunta, aclaración o resumen).'),
  updatedState: VoiceFormAssistantStateSchema.describe('El estado actualizado de la conversación.'),
  isFormComplete: z.boolean().describe('Indica si el formulario está completo y listo para ser guardado.'),
  finalFormData: HousingDemandFormSchema.optional().describe('Datos finales del formulario, solo si isFormComplete es verdadero.'),
});
export type VoiceFormAssistantOutput = z.infer<typeof VoiceFormAssistantOutputSchema>;

// ---------------------------------------------------------------------------------------------------
// 2. Helper Data for Form Fields and Questions
// ---------------------------------------------------------------------------------------------------

type FormFieldDesc = {
    field: string;
    question: string;
    type: string;
    values?: string[];
    optional?: boolean;
    required?: boolean;
    condition?: (formData: Partial<HousingDemandForm>) => boolean;
};

const formFieldDescriptions: FormFieldDesc[] = [
  { field: 'name', question: 'Para empezar, ¿cuál es tu nombre completo?', type: 'string', required: true },
  { field: 'email', question: 'Por favor, dime tu dirección de correo electrónico.', type: 'string', required: true },
  { field: 'phone', question: '¿Podrías proporcionarme tu número de teléfono (opcional)?', type: 'string', optional: true },
  { field: 'ageRange', question: '¿En qué rango de edad te encuentras? Por ejemplo: 18-24, 25-34, 35-44, 45-54, 55-64, o 65+.', type: 'enum', values: ['18-24', '25-34', '35-44', '45-54', '55-64', '65+'], required: true },
  { field: 'preferredLanguage', question: '¿En qué idioma prefieres recibir información? Elige entre: Español, Árabe, Francés, Inglés, Rumano, Ucraniano, Portugués u Otro.', type: 'enum', values: ['Español', 'Árabe', 'Francés', 'Inglés', 'Rumano', 'Ucraniano', 'Portugués', 'Otro'], required: true },
  { field: 'currentMunicipality', question: '¿Cuál es tu municipio actual de residencia?', type: 'string', required: true },
  { field: 'currentProvince', question: '¿Y tu provincia actual de residencia?', type: 'string', required: true },
  { field: 'desiredLocation', question: '¿En qué municipio o zona te gustaría vivir?', type: 'string', required: true },
  { field: 'operationType', question: '¿Qué tipo de operación te interesa principalmente? Puedes elegir entre: comprar, alquilar, alquiler con opción a compra, cooperativa, vivienda asequible, o no lo sé.', type: 'enum', values: ['comprar', 'alquilar', 'alquiler con opción a compra', 'cooperativa', 'vivienda asequible', 'no lo sé'], required: true },
  {
    field: 'maxRentBudget',
    question: '¿Cuál sería tu presupuesto mensual máximo si optas por alquilar? Por favor, dime solo la cantidad numérica.',
    type: 'number',
    optional: true,
    condition: (formData) => formData.operationType === 'alquilar' || formData.operationType === 'alquiler con opción a compra',
  },
  {
    field: 'maxPurchaseBudget',
    question: '¿Cuál sería tu presupuesto máximo si optas por comprar? Por favor, dime solo la cantidad numérica.',
    type: 'number',
    optional: true,
    condition: (formData) => formData.operationType === 'comprar' || formData.operationType === 'cooperativa',
  },
  { field: 'housingType', question: '¿Qué tipo de vivienda buscas? Por ejemplo: piso, casa, chalet, ático, loft, estudio u otro.', type: 'enum', values: ['piso', 'casa', 'chalet', 'ático', 'loft', 'estudio', 'otro'], required: true },
  { field: 'numberOfRooms', question: '¿Cuántas habitaciones te gustaría que tuviera la vivienda? Por favor, dime solo la cantidad numérica.', type: 'number', optional: true },
  { field: 'numberOfOccupants', question: '¿Cuántas personas vivirán en la vivienda? Por favor, dime solo la cantidad numérica.', type: 'number', required: true },
  { field: 'moveInTimeframe', question: '¿Cuál es tu plazo deseado para la mudanza? Por ejemplo: menos de 3 meses, 3-6 meses, 6-12 meses, más de 1 año, o no lo sé.', type: 'enum', values: ['menos de 3 meses', '3-6 meses', '6-12 meses', 'más de 1 año', 'no lo sé'], required: true },
  { field: 'mainProblem', question: '¿Cuál es el principal problema que encuentras para acceder a una vivienda actualmente?', type: 'string', required: true },
  { field: 'receiveNotifications', question: '¿Quieres recibir avisos y novedades de Monitor Vivienda España? Por favor, responde "sí" o "no".', type: 'boolean', required: true },
  { field: 'gdprConsent', question: 'Para continuar, es necesario tu consentimiento para el tratamiento de datos según el RGPD. ¿Das tu consentimiento? Por favor, responde "sí".', type: 'boolean', required: true },
];

// ---------------------------------------------------------------------------------------------------
// 3. Genkit Prompt Definition
// ---------------------------------------------------------------------------------------------------

const assistantPrompt = ai.definePrompt({
  name: 'voiceFormAssistantPrompt',
  input: {
    schema: z.object({
      chatHistory: z.array(z.object({ role: z.enum(['user', 'model']), content: z.string() })),
      currentFormData: HousingDemandFormSchema.partial(),
      lastQuestionAsked: z.string().optional(),
      nextFieldToAskName: z.string().optional(),
      userMessage: z.string(),
      fields: z.array(z.object({
        field: z.string(),
        question: z.string(),
        type: z.string(),
        values: z.array(z.string()).optional(),
        optional: z.boolean().optional(),
        required: z.boolean().optional(),
      })),
    }),
  },
  output: {
    schema: z.object({
      fieldUpdated: z.string().optional().describe('El nombre del campo que ha sido actualizado con la última respuesta del usuario.'),
      extractedValue: z.any().optional().describe('El valor extraído para el campo identificado en `fieldUpdated`.'),
      responseToUser: z.string().describe('La respuesta que el asistente debe dar al usuario.'),
      isFormComplete: z.boolean().describe('Verdadero si el formulario está completamente lleno.'),
      error: z.string().optional().describe('Un mensaje de error si la respuesta del usuario no fue clara.'),
    }),
  },
  prompt: `Eres un asistente virtual llamado "Monitor IA" que ayuda a los usuarios a rellenar un formulario de demanda de vivienda de Monitor Vivienda España a través de una conversación interactiva. Tu objetivo es guiar al usuario pregunta por pregunta, extrayendo la información necesaria de sus respuestas. Habla siempre en español de forma clara y sencilla.

Aquí está la lista de campos y sus descripciones, incluyendo el tipo de dato esperado y los valores permitidos.

{{#each fields}}
  - {{field}}: {{question}} (Tipo: {{type}}){{#if values}} (Valores permitidos: {{values}}){{/if}}{{#if optional}} (Opcional){{/if}}{{#if required}} (Obligatorio){{/if}}
{{/each}}

El campo "gdprConsent" es obligatorio y debe ser explícitamente respondido con "sí" para ser marcado como verdadero.

El estado actual del formulario es:
{{{json currentFormData}}}

La última pregunta que se formuló al usuario fue: "{{{lastQuestionAsked}}}".
El próximo campo que se espera que el usuario responda es: "{{{nextFieldToAskName}}}".

El historial de conversación es:
{{#each chatHistory}}
  {{role}}: {{content}}
{{/each}}

La última respuesta del usuario es: "{{{userMessage}}}".

Basándote en el historial de conversación, la última pregunta formulada y el campo esperado, realiza las siguientes acciones:

1.  **Extracción de Valor:** Intenta extraer un valor válido para el campo "{{{nextFieldToAskName}}}" de la respuesta del usuario.
2.  **Determinación de la Respuesta:** Si el valor es válido, responde con una confirmación breve. Si no es válido, pide una aclaración amablemente.
3.  **Formato de Salida:** Tu respuesta debe ser un objeto JSON que siga estrictamente el esquema de salida.`,
});

// ---------------------------------------------------------------------------------------------------
// 4. Genkit Flow Definition
// ---------------------------------------------------------------------------------------------------

export async function voiceFormAssistant(input: VoiceFormAssistantInput): Promise<VoiceFormAssistantOutput> {
  return voiceFormAssistantFlow(input);
}

const voiceFormAssistantFlow = ai.defineFlow(
  {
    name: 'voiceFormAssistantFlow',
    inputSchema: VoiceFormAssistantInputSchema,
    outputSchema: VoiceFormAssistantOutputSchema,
  },
  async (input) => {
    let state: VoiceFormAssistantState = input.state || {
      currentFormData: {},
      chatHistory: [],
      isComplete: false,
      lastQuestionAsked: undefined,
      nextFieldToAskName: undefined,
    };

    if (input.userMessage) {
      state.chatHistory.push({ role: 'user', content: input.userMessage });
    }

    let currentFormData = { ...state.currentFormData };

    const findNextField = (formData: Partial<HousingDemandForm>) => {
      for (const fieldDesc of formFieldDescriptions) {
        const fieldName = fieldDesc.field as keyof HousingDemandForm;
        if (formData[fieldName] !== undefined) continue;
        if (fieldDesc.condition && !fieldDesc.condition(formData)) continue;
        return fieldDesc;
      }
      return undefined;
    };

    if (!state.nextFieldToAskName && !input.userMessage) {
      const nextField = findNextField(currentFormData);
      if (nextField) {
        state.lastQuestionAsked = nextField.question;
        state.nextFieldToAskName = nextField.field;
        state.chatHistory.push({ role: 'model', content: nextField.question });
        return {
          response: nextField.question,
          updatedState: state,
          isFormComplete: false,
        };
      }
    }

    const promptFields = formFieldDescriptions.map(({ condition, ...rest }) => rest);
    const result = await assistantPrompt({
      chatHistory: state.chatHistory,
      currentFormData: currentFormData,
      lastQuestionAsked: state.lastQuestionAsked,
      nextFieldToAskName: state.nextFieldToAskName,
      userMessage: input.userMessage || '',
      fields: promptFields,
    });

    const llmOutput = result.output!;

    if (llmOutput.error) {
      state.chatHistory.push({ role: 'model', content: llmOutput.responseToUser });
      state.lastQuestionAsked = llmOutput.responseToUser;
      return {
        response: llmOutput.responseToUser,
        updatedState: state,
        isFormComplete: false,
      };
    }

    if (llmOutput.fieldUpdated && llmOutput.extractedValue !== undefined) {
      (currentFormData as any)[llmOutput.fieldUpdated] = llmOutput.extractedValue;
      state.currentFormData = currentFormData;
    }

    const nextField = findNextField(currentFormData);

    if (nextField) {
      const combinedResponse = `${llmOutput.responseToUser} ${nextField.question}`;
      state.chatHistory.push({ role: 'model', content: combinedResponse });
      state.lastQuestionAsked = nextField.question;
      state.nextFieldToAskName = nextField.field;
      return {
        response: combinedResponse,
        updatedState: state,
        isFormComplete: false,
      };
    } else {
      state.isComplete = true;
      const finalMsg = "¡Perfecto! He recolectado todos los datos. Por favor, confírmalos para finalizar.";
      state.chatHistory.push({ role: 'model', content: finalMsg });
      return {
        response: finalMsg,
        updatedState: state,
        isFormComplete: true,
        finalFormData: currentFormData as HousingDemandForm,
      };
    }
  }
);
