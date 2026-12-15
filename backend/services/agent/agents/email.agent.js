import { getModel } from "../config/llmModels.js"
import { checkAgentLimit } from "../config/agentLimit.js"
import { deductCredits } from "../utils/deductCredits.js"

export const emailAgent = async (state) => {
    try {
        await checkAgentLimit(state.userId, "email")

        const llm = await getModel("chat")
        const response = await llm.invoke(`
You are Fable 10.0 Email Agent.

Write a polished email based on the request.

Return ONLY valid JSON:
{
  "subject": "Clear subject line",
  "body": "Complete email body"
}

Rules:
- Do not use markdown or code fences.
- Use a natural greeting and closing.
- Match the requested tone.
- Keep it concise and ready to send.
- Do not claim to send the email.

User request:
${state.prompt}
`)

        await deductCredits(state.userId, "email")

        return {
            ...state,
            aiResponse: response.content
        }
    } catch (error) {
        return {
            ...state,
            aiResponse: JSON.stringify({
                subject: "Email draft",
                body: error?.data?.message || "Unable to generate the email."
            })
        }
    }
}
