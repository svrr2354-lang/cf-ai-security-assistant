## Development Log & Prompts

### Setting up the Environment
- **What happened:** I ran into a frustrating naming error because my Windows folder path had capital letters and spaces. Cloudflare’s CLI really didn't like that.
- **The fix:** I stepped back into the parent directory and manually forced a lowercase name (`cf-ai-security-assistant`) to get the project initialized.
- **Actual Prompt:** "Wrangler is giving me a naming error on Windows. How do I force a lowercase project name in an existing folder?"

### Designing the Logic
- **Goal:** I wanted to build a security tool that doesn't just forget the conversation after one message.
- **The approach:** I used a Worker to manage the "brain" (Llama 3.3) and linked it to a Durable Object to store the session history.
- **Actual Prompt:** "I'm building a security analyzer on Cloudflare. Give me a TypeScript example of a Worker using Llama 3.3 that saves chat history in a Durable Object so it has context."