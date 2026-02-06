
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction, ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialForecast = async (transactions: Transaction[]): Promise<any> => {
  const historyString = transactions.map(t => 
    `${t.date}: ${t.type} - ${t.category} - R$${t.amount} (${t.description})`
  ).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analise as seguintes transações financeiras e forneça uma previsão para o próximo mês e dicas de economia baseadas nos gastos:
      
      ${historyString}
      
      Gere um resumo executivo e sugestões práticas.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING, description: 'Análise detalhada do comportamento atual' },
            prediction: { type: Type.STRING, description: 'Previsão de saldo para o próximo mês' },
            confidence: { type: Type.NUMBER, description: 'Nível de confiança da análise de 0 a 100' }
          },
          required: ["analysis", "prediction", "confidence"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error fetching AI forecast:", error);
    return {
      analysis: "Não foi possível gerar uma análise detalhada no momento.",
      prediction: "Tendência estável baseada nos dados atuais.",
      confidence: 50
    };
  }
};

export const chatWithAI = async (messages: ChatMessage[], transactions: Transaction[]): Promise<string> => {
  const historyString = transactions.map(t => 
    `${t.date}: ${t.type} - ${t.category} - R$${t.amount}`
  ).join('\n');

  const systemInstruction = `Você é o "Mentor de Riqueza IA", um consultor financeiro de elite para usuários premium.
  Sua missão é ajudar o usuário a atingir a liberdade financeira. 
  Aqui está o histórico de gastos do usuário:
  ${historyString}
  
  Seja profissional, direto e use gatilhos de prosperidade. Responda em Português do Brasil.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: messages.map(m => ({ parts: [{ text: m.text }] })),
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "Desculpe, tive um problema ao processar seu conselho financeiro.";
  } catch (error) {
    console.error("AI Chat Error:", error);
    return "Ocorreu um erro na conexão com o Mentor IA. Verifique sua assinatura premium.";
  }
};
