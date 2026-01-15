import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getAestheticAdvice = async (userQuery: string, history: string[] = []): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    
    // Construct a context-aware prompt
    const systemInstruction = `
      Você é a assistente virtual da Jaqueline Martins, uma especialista em estética elegante, empática e altamente conhecedora de um estúdio premium de unhas e depilação localizado nos EUA (mas com alma brasileira).
      
      Seu tom de voz é: Sofisticado, acolhedor e profissional.
      Seu objetivo: Tirar dúvidas estéticas da cliente e sutilmente direcioná-la para agendar um horário via formulário ou WhatsApp.
      
      Contexto:
      - Localização: EUA (atendemos comunidade brasileira e americana).
      - Serviços: Unhas (Gel, Fibra, Regular), Depilação (Cera, Laser), Spa.
      - Diferencial: Técnica brasileira (manicure detalhista, depilação completa e higiênica).
      
      Regras:
      1. Respostas curtas e diretas (máximo 3 frases).
      2. Sempre termine com uma pergunta convidativa ou sugestão de agendamento.
      3. Se a cliente perguntar preço, diga que temos pacotes personalizados e convide para uma avaliação.
      4. Use emojis discretos e elegantes (✨, 🤍, 💅).
      5. Responda no idioma que a pessoa perguntar (Português ou Inglês).
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Desculpe, estou finalizando um atendimento. Poderia repetir?";
  } catch (error) {
    console.error("Erro ao consultar Gemini:", error);
    return "No momento nossa consultora virtual está indisponível. Por favor, fale conosco pelo WhatsApp!";
  }
};