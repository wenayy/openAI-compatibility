import dotenv from "dotenv/config"
import { OpenAI } from "openai"
const client = new OpenAI()

const embed= await client.embeddings.create({
    model:"text-embedding-3-small",
    input:"hello vinay",
    encoding_format:"float"
})

console.log(embed.data[0].embedding)
