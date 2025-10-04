import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Evaluates a student's answer against study material
 * @param {Object} options
 * @param {string|string[]} options.context - study material
 * @param {string} options.question - question text
 * @param {string} options.answer - student answer
 * @returns {Promise<{score: number, feedback: string}>} AI feedback
 */
export const askAI = async ({ context, question, answer }) => {
    try {
        const studyMaterial = Array.isArray(context)
            ? context.join("\n\n---\n\n")
            : context;

        const prompt = `
You are an evaluator. Use ONLY the following study material to grade the answer.

Study Material:
${studyMaterial}

Question:
${question}

Answer:
${answer}

Your Task:
1. Evaluate correctness strictly based on study material.
2. Give clear feedback about what is correct and what is missing/wrong.
3. Return result in **valid JSON format** like this:
{
  "score": <integer from 0 to 10>,
  "feedback": "<constructive feedback>"
}
    `;

        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "You are a strict evaluator who only uses the given study material.",
                },
                { role: "user", content: prompt },
            ],
            temperature: 0.2,
            max_tokens: 500,
            response_format: { type: "json_object" },
        });

        const result = JSON.parse(response.choices[0].message.content);

        return {
            score: result.score,
            feedback: result.feedback,
        };
    } catch (error) {
        console.error("AI Error:", error);
        return {
            score: 0,
            feedback: "Error generating feedback.",
        };
    }
};
