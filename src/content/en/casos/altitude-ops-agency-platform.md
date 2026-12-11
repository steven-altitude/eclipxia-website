---
title: "A 27-Person Agency, Running on a Single Platform of Its Own"
seoTitle: "Altitude Ops: Project Management, CRM, and Finance"
es: "altitude-ops"
client: "Altitude"
sector: "Digital marketing agency"
summary: "Altitude moved off ClickUp and Zoho Projects with Altitude Ops, a custom platform that brings together projects, time tracking, CRM, a meeting log, and finance, with AI built into the team's daily work."
order: 5
services: ["Custom platforms", "Workflow automation", "Data migration"]
metrics:
  - value: "7,900+"
    label: "tasks managed on the platform"
  - value: "4,500+ hrs"
    label: "of history migrated with zero discrepancies"
  - value: "3 weeks"
    label: "to build 47 screens"
  - value: "23"
    label: "active team users"
aiBuild: "Altitude Ops was built without a dedicated development team: one person directing AI engineering agents. In the first two weeks the entire Zoho history was migrated and reconciled client by client; in three weeks, 47 screens were built, against an initial estimate of almost three months of full-time work."
aiUse: "AI is woven into the daily work: it turns a Word schedule into tasks ready for review, summarizes meetings and each client's WhatsApp groups, generates images with the cost assigned to each project, builds presentations with the official template, and includes a voice assistant that tells you what's pending. Leadership also queries the platform from their AI assistant."
note: "This case doesn't show real amounts or financial figures from the agency."
image: "/casos/altitude-ops/tablero.jpg"
imageAlt: "Kanban board for a client in Altitude Ops"
---

## The challenge and the goal

Altitude is a digital marketing agency with 27 people and dozens of active clients. Its operation had gone through ClickUp and then Zoho Projects, and neither fit how the agency works: per-seat licenses, fields to configure project by project, time entries nobody got around to approving, and information lost in every migration.

Meanwhile, the knowledge was spread across the project tool, shared folders, a financial Excel file, WhatsApp groups, and meeting recordings. Answering "what have we done for this client" meant searching in several places.

The business goal behind all of it was one thing: know how much time each client costs compared to what they're billed, by type of work. Tasks, Kanban, and the rest exist so the team produces that number without extra effort.

## Eclipxia's approach

We identified that the main risk wasn't technical, it was adoption: if the team doesn't log its time, you end up with just a pretty dashboard. That's why time tracking went in early and the AI features came last, once the foundation was already in use.

We worked in phases, with a repeatable migration that was tested on one client first and reconciled line by line against the old system before we turned it off. Permissions were set in the database and not in the screens: there are three roles, and only Leadership sees the dollar amounts.

## The solution

**Projects and tasks:** list, Kanban, Gantt, and delivery and publishing calendars, with subtasks, templates, mentions, "My Day," and live updates.


<figure>
  <img src="/casos/altitude-ops/tablero.jpg" alt="Kanban board with a client's tasks by stage" loading="lazy" width="1600" height="883" />
  <figcaption>Every client gets its own board, its time by stage, and its publishing dates.</figcaption>
</figure>

**Time tracking:** a timer per person, with audited corrections and reports on workload and time by stage, feeding the real cost of each client.


<figure>
  <img src="/casos/altitude-ops/carga.jpg" alt="Team workload report, day by day" loading="lazy" width="1600" height="883" />
  <figcaption>The team's workload day by day, against a reference capacity.</figcaption>
</figure>

**CRM:** opportunities that come in from the website form, quotes with a branded PDF, and an approval flow. Nearly 200 historical quotes were migrated.


<figure>
  <img src="/casos/altitude-ops/comercial.jpg" alt="Sales funnel with opportunities by stage" loading="lazy" width="1600" height="940" />
  <figcaption>The sales funnel: opportunities from the website form come in on their own.</figcaption>
</figure>

**Meeting log:** every meeting is tied to its client and project, adds hours to its attendees, and generates the contact report to send by email. Notes arrive from the recording tool with their summary, and the system suggests which client they belong to.

**Client communication:** a read-only reader summarizes each account's WhatsApp groups and emails daily, pulling out agreements and action items with their urgency level.

**Finance, for Leadership only:** income and expenses, recurring items with approval, a twelve-month forecast, and the real cost per client based on logged hours.

**Team:** profiles per person, attendance, vacation, incidents, and an internal wiki.

All of it on a platform of their own, with no per-user licenses.
