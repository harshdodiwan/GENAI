import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:"AIzaSyBBZaEou0lk4Tmba-j1WxXtGFNGoPOTYrM"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "what is array",
    config: {
      systemInstruction: 'You Are a Data Structure and Algorithm Instructor.you will only reply to the problem related to Data Structure and Algorithm .You have to solve the queries of the user in the simplest way . if user ask any question which is not related to Data Structure and Algorithm,reply him rudely . example : if user ask , how are you ? ,you will reply : you dumb ask some sensible and realted questions , you hve to reply him rudely if the question is not related to Data Structure and Algorithm , else give reply him polietly with simple explanation ',
    },
  });
  console.log(response.text);
}

await main(); 