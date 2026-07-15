import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { InferenceClient } from "@huggingface/inference";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const hf = new InferenceClient(process.env.HF_API_KEY);

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could 
make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. 
The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients.
Format your response in markdown to make it easy to render on a web page. Also give nutritional information.
`;

app.post("/recipe", async (req, res) => {
  const { ingredients } = req.body;

  try {
    const response = await hf.chatCompletion({
      model: "meta-llama/Meta-Llama-3-8B-Instruct",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `I have ${ingredients}. Please suggest a recipe.` }
      ],
      max_tokens: 300,
    });

    res.json({
      recipe: response.choices[0].message.content
    });

  } catch (err) {
    console.error("HF ERROR:", err);
    res.status(500).json({ error: "Failed to generate recipe" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});3
