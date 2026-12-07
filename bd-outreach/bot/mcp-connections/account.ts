import { defineConnection } from "@grok/agent-sdk/connections";

// Clint's BD Gmail connector (Cursor account label: bd).
// Connect/confirm it on the Deployed Agents page after host deploy.
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  servers: ["bd", "Gmail--bd", "Gmail"],
});
