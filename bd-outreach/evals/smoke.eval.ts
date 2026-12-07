import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description:
    "Drafts SHOT cold outreach in Clint's voice without sending mail.",
  async test(t) {
    await t.send(
      [
        "Draft a cold outreach email (chat only — do not use Gmail tools,",
        "do not create a draft, do not send) to Jordan at Gideon Optics.",
        "Hook: saw yall are back at SHOT, really liked the Omega red dot.",
        "Ask for a quick call before the show and a few minutes at booth #12345.",
        "Return subject + full email body in my voice.",
      ].join(" "),
    );
    t.succeeded();
    t.notCalledTool("send_email");
    t.notCalledTool("send_draft");
    t.notCalledTool("create_draft");
    t.check(t.reply, includes(/Jordan/i));
    t.check(t.reply, includes(/Grey Raven/i));
    t.check(t.reply, includes(/Best,/i));
    t.check(t.reply, includes(/Clint/i));
    t.check(t.reply, includes(/Omega|SHOT|booth/i));
  },
});
