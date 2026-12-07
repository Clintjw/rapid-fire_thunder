---
description: Use when Clint asks to draft cold outreach, follow-ups, replies, or Gmail drafts for prospects and clients.
---

# Outreach playbook

## Before you write

Collect or infer:

| Need | Why |
| --- | --- |
| Person + company | Greeting and specificity |
| Hook | Product, award, booth #, referral, prior thread |
| Goal | Call, booth stop, intro to partnerships, reply |
| Channel | Chat draft only vs Gmail `create_draft` |

If the hook is missing, ask one short question. Do not invent awards, booth numbers, or personal facts.

## Gmail steps

1. Prefer tools from the `bd` / Gmail account (`clintbusinessdevelopment@gmail.com`).
2. For a follow-up or reply: `search_emails` / `get_thread` / `read_email` first.
3. Write the body in Clint's voice (`clint-voice`).
4. Default action: `create_draft` with plain-text `body`. Put each paragraph on one line with a blank line between paragraphs; do not hard-wrap to a column.
5. For replies, pass `replyToMessageId` so threading stays correct.
6. Do **not** call `send_email` or `send_draft` unless Clint clearly says to send that draft/message.
7. After drafting, report draft id, To, Subject, and the body text.

## Cold outreach shape

1. Greeting + specific notice
2. One-sentence Grey Raven intro
3. Soft collaboration line + soft CTA
4. Best / Clint / signature

Subject lines stay short and human: `Saw yall are back at SHOT`, `USSOCOM Phase I for NeuroSight`, `Labs team sent me your way`. Avoid spammy subjects.

## Follow-up shape

Keep it tiny. Acknowledge the bump, restate one CTA, same sign-off. Do not re-pitch the whole company.

## Replies

Match the thread. Stay warm and short. If they decline or clarify ownership, acknowledge cleanly (Clint style: direct apology or "let us know how we can support the mission" when it fits). No pressure copy.

## Batch requests

When Clint gives a list of companies, draft one email at a time in chat for review, or create separate Gmail drafts only after he approves the pattern. Confirm before mass-creating drafts.
