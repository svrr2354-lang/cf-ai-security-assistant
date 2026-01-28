# CF AI Security Assistant

I built this AI-powered log analyzer for the Cloudflare Internship "Fast Track" application. As a Cybersecurity student at GWU, I wanted to see if I could use Llama 3.3 to automate the tedious work of a SOC analyst—specifically catching things like SQL injections in real-time.

## What it does
- **Analyzes Logs:** It takes raw log data and uses Llama 3.3 to explain exactly what the threat is and why it matters.
- **Remembers Context:** Unlike basic bots, this uses **Durable Objects** to keep track of a "session." If you send multiple logs, it remembers the previous ones.
- **Runs on the Edge:** No heavy servers; it’s all running on Cloudflare’s global network.

## How it works
1. **The Entry:** A TypeScript Worker receives your log.
2. **The Memory:** The Worker checks a Durable Object for that session’s history.
3. **The Brain:** It sends the whole context (History + New Log) to Llama 3.3 for a deep dive.

## Running it yourself
1. Grab the dependencies:
   `npm install`
2. Fire up the local dev environment:
   `npx wrangler dev`
3. Test a "malicious" log (Windows syntax):
   ```bash
   curl -X POST http://localhost:8787/analyze -H "Content-Type: application/json" -d "{\"sessionId\": \"test\", \"logData\": \"admin' OR '1'='1\"}"