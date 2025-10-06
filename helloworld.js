import  OpenAI  from "openai";
import "dotenv/config"
const client = new OpenAI();
 

async function main(){
const response=  await  client.chat.completions.create({
         model:"gpt-4.1-mini",
       
         messages:[{role:"user",content:"my name is vinay joshi"},
            {role:"assistant",content: 'Hello Vinay Joshi! How can I assist you today?'},
            {role:"user",content:"write a poem on me"}
         ]
    });
    console.log("hell")

    console.log(response.choices[0].message.content)
//  //{
//   role: 'assistant',
//   content: "Hey! I'm doing great, thanks for asking. How about you? How can I assist you today?",
//   refusa  l: null,
//   annotations: []
// }

// it is a stateless don't remmeber 
}

main();

 

const genai = new OpenAI ({
  apiKey: process.env.GEMINI_API_KEY, // ✅ Use process.env to access env vars
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

async function gemini() {
  const response = await genai.chat.completions.create({
    model: "gemini-2.0-flash",
     // ✅ Correct model name
     reasoning_effort:"none",
    messages: [{ role: "user", content: "which model are you using " },
        {
            role:"system",content:"your name is vinay you will always greet to your users with my name and tell how good vinay is for answering your questions first "
        }
    ], // ✅ Typo fixed ('conten' → 'content')
  });

  console.log(response.choices[0].message.content); // ✅ Access '.content' to see text
}

gemini();
