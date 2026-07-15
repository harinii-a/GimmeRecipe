
export async function getRecipeFromLLM(ingredientsArr) {
  try {
    const response = await fetch("http://localhost:5000/recipe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ingredients: ingredientsArr.join(", "),
      }),
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();
    return data.recipe;

  } catch (err) {
    console.error("Frontend Error:", err);
    return "Something went wrong while generating the recipe.";
  }
}
