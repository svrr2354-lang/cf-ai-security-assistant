import { DurableObject } from "cloudflare:workers";

/**
 * STATEFUL COMPONENT: Durable Object to store chat memory
 * This satisfies the "Memory or state" requirement.
 */
export class MyDurableObject extends DurableObject {
  async getChatHistory(): Promise<any[]> {
    return (await this.ctx.storage.get("history")) || [];
  }

  async saveChatHistory(history: any[]) {
    await this.ctx.storage.put("history", history);
  }
}

/**
 * MAIN WORKER: Coordination and AI Analysis
 */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Only handle POST requests to /analyze
    if (url.pathname === "/analyze" && request.method === "POST") {
      const { logData, sessionId } = await request.json() as any;

      // 1. Coordinate with Durable Object for session memory
      const id = env.MY_DURABLE_OBJECT.idFromName(sessionId || "default");
      const stub = env.MY_DURABLE_OBJECT.get(id);
      let history = await stub.getChatHistory();

      // 2. Add current log to history
      history.push({ role: "user", content: `Analyze this log for security threats: ${logData}` });

      // 3. Call Llama 3.3 for expert analysis
      const aiResponse = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
        messages: [
          { role: "system", content: "You are a Senior Security Operations Center (SOC) Analyst. Identify threats like SQL injection or XSS." },
          ...history
        ]
      });

      // 4. Update history and return response
      history.push({ role: "assistant", content: (aiResponse as any).response });
      await stub.saveChatHistory(history);

      return new Response(JSON.stringify(aiResponse), { headers: { "Content-Type": "application/json" } });
    }

    return new Response("Security Assistant is Active. Send a POST to /analyze");
  },
};