---
title: "A School That Answers, Sells, and Runs on AI"
seoTitle: "EscuelaSM: AI Sales Assistant and School System"
es: "escuelasm-asistente-ia-y-sistema"
client: "EscuelaSM"
sector: "Education"
summary: "We replaced a closed third-party bot with Sofía, an in-house AI assistant that handles WhatsApp 24/7, and built the academic and billing system the school now queries by chatting with AI."
order: 2
services: ["AI sales assistant", "Custom platforms", "Workflow automation"]
metrics:
  - value: "1,067"
    label: "conversations handled by AI in its first month"
  - value: "≈ 1¢"
    label: "in AI cost per complete conversation"
  - value: "1,830"
    label: "students migrated to the new system"
  - value: "9 of 17"
    label: "October enrollments started with the assistant"
aiBuild: "The system, the assistant, and its testing lab were built with AI engineering agents. We compared five models against the same battery of tests, used auditor agents to review real conversations, and simulated 153 conversations with fictional customers before every major change."
aiUse: "AI is at the center of the operation: Sofía answers, classifies, and follows up with every lead, reads payment receipts and voice notes, and alerts a person when needed. The director checks students, payments, and sales by asking his own AI assistant or by texting the same WhatsApp."
image: "/casos/escuelasm-asistente-ia-y-sistema/sofia-comprobante.jpg"
imageAlt: "The AI assistant reads a payment receipt and alerts the team with the sale signal"
---

## The challenge and the goal

EscuelaSM sells digital marketing courses in Guayaquil, and almost all of its leads arrive through ads that open WhatsApp. Support was handled by a third-party bot service with a license and a per-contact fee: a closed box that didn't let them measure or tweak how it sold.

Behind the chat, the picture was similar. Management ran on a legacy system inherited from a previous developer, payments and invoices were tracked by hand in spreadsheets that identified students by name only, and the virtual classroom depended on WordPress plugins. Nobody could say with confidence how much was really being billed each month.

The goal: in-house support that's measurable and available around the clock, on top of a system where student, sales, and payment data is complete and can be queried without asking anyone for a report.

## Eclipxia's approach

We swapped licenses for infrastructure that's theirs and measurable. We defined a single source of truth for courses, dates, and prices, feeding the website and the assistant equally so they never say different things. And we put quality ahead of speed: no version of the assistant goes live without passing an exam of real conversations.

## The solution

**Sofía, the sales assistant.** She handles WhatsApp 24/7 and responds in under a second of processing time:

- **Informs:** courses, schedules, formats, and payment methods, always from the official information.
- **Understands** voice notes and photos, and if the photo is a payment receipt, she reads the bank, amount, and date.
- **Classifies** each lead by course, level of interest, format, and objection, and logs them in the CRM.
- **Follows up** with scheduled reminders inside WhatsApp's free messaging window. In October, 7 out of 8 chat sales responded to one of those reminders.
- **Knows when to stay quiet:** if someone on the team writes in, she steps back, and if the customer asks for an agent or sends a payment, she alerts the director.


<figure>
  <img src="/casos/escuelasm-asistente-ia-y-sistema/sofia-comprobante.jpg" alt="Conversation in the support inbox: the AI reads the payment receipt, tags the case, and leaves a sale signal for the team" loading="lazy" width="1600" height="1320" />
  <figcaption>A real sale: the customer sends a photo of the receipt, the AI reads it, tags the payment for validation, and alerts the team. Customer data anonymized.</figcaption>
</figure>

A verifier checks every link, amount, or date before it's sent, and the team edits courses and prices from a no-code panel with version history.

**The in-house system.** Students, courses and cohorts, instructors, attendance, and certificates with a verifiable code. Payments reconciled against the bank and invoicing, with reports that separate what was sold, what was collected, and what was invoiced, and ad spend compared with sales. It includes email campaigns, an in-house virtual classroom that replaced WordPress, and an AI-generated web page for each student. The migration brought over 100% of the history, and users kept their passwords.
