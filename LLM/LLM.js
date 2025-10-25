import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';

const ai = new GoogleGenAI({ apiKey: "AIzaSyCZbHhAnBUzz_K998lyBJBdGFG5H5sxLHo" });

const History = []


async function chatting(userProblem) {

  History.push({
    role:'user',
    parts : [{text:userProblem}]
  })
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",


    // contents: "hi, my name is harsh dodiwan",



    // to make gen ai remember the old context 

    // contents: [
    //   {hii
    //     role: 'user',
    //     parts: [{ text: "hi, my name is harsh dodiwan" }]
    //   },
    //   {
    //     role: 'model',
    //     parts: [{ text: "Hi Harsh! It's nice to meet you." }]
    //   },
    //   {
    //     role: 'user',
    //     parts: [{ text: "what is my name " }]
    //   }
    // ]

    contents : History

  });

    History.push({
    role:'model',
    parts : [{text:response.text}]
  })

  console.log("\n");
  console.log(response.text);
} 

async function main(){

  const userProblem =  readlineSync.question("Ask Me Anything--> ");
  await chatting (userProblem) ;
  main();

}


main();

