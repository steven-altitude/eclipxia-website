---
title: "From Data Typed Three Times to Reports You Ask For in Conversation"
seoTitle: "Agripalmec: Agricultural Data Platform with AI"
es: "agripalmec-plataforma-de-datos"
client: "Agripalmec"
sector: "Agribusiness · Palm oil"
summary: "A palm oil company replaced field forms, a desktop database, spreadsheets, and a monthly-refresh dashboard with a single platform. Management now pulls live reports by chatting with AI."
order: 3
services: ["Data engineering", "Custom platforms", "AI connector for management"]
metrics:
  - value: "≈ 40 hrs"
    label: "a month of data entry eliminated (estimate)"
  - value: "6 weeks"
    label: "from first version to production"
  - value: "350K+"
    label: "historical records migrated since 2020"
  - value: "1 time"
    label: "each data point is entered, right where it happens"
aiBuild: "The platform was built with AI engineering agents. That took us from first version to production in six weeks and reconciled to the penny more than 600,000 rows from the legacy system, an audit job that would have taken months by hand."
aiUse: "We opened an MCP connector so managers can query the platform from Claude in plain language: they ask about production, labor, or costs and get the report right away, with live data and nothing to export. Access is read-only and every query is logged."
note: "For client confidentiality, this case doesn't detail the calculation rules or the internal operating figures."
image: "/casos/agripalmec-plataforma-de-datos/integracion.jpg"
imageAlt: "The three previous platforms merged into a single one"
---

## The challenge and the goal

At Agripalmec, every field data point was typed at least twice and passed through tools that didn't talk to each other. Field supervisors filled out forms, someone in the office re-keyed them one by one into a desktop database, the data was then exported to spreadsheets and sorted by hand, and finally it fed a dashboard that was refreshed once a month.

The cost wasn't just time. The database lived on a single computer, backups didn't always protect the data, and there was no record of who changed what. Management made decisions based on the latest export available, not on what was happening in the field.


<figure>
  <img src="/casos/agripalmec-plataforma-de-datos/antes.jpg" alt="Forms, a desktop database, and a reporting dashboard that weren't connected" loading="lazy" width="1600" height="1042" />
  <figcaption>The starting point: three tools that didn't talk to each other.</figcaption>
</figure>

The goal was simple to state: every data point gets entered once, right where it happens, and everybody sees the same thing.

## Eclipxia's approach

We treated it as a data engineering project before a software one. First we audited: we went through dozens of spreadsheets and documented the data quality problems that were skewing the reports, some with figures counted several times over. With that, we designed a new data model and migrated the complete history from 2020, reconciled to the penny against the old system.

Only then did we build on top of it, in phases: the field app, the management console, the reports, and finally the AI connector. Along the way the client decided to retire the legacy system entirely, and the plan absorbed that without a restart.

## The solution

**What got replaced:**

- Paper forms and shared sheets → an app on field supervisors' phones that works with no signal.
- A database on a single computer → a cloud platform with daily backups, role-based access, and a log of every change.
- Calculations assembled by hand in spreadsheets → processes calculated and reconciled inside the system.
- A monthly-refresh dashboard → the same indicators, up to date, with Excel and PDF export.


<figure>
  <img src="/casos/agripalmec-plataforma-de-datos/integracion.jpg" alt="Field app, approval, a single cloud database, and a reporting console" loading="lazy" width="1600" height="1042" />
  <figcaption>Today: the data goes in once, in the field, and everything else flows from there.</figcaption>
</figure>

<figure>
  <img src="/casos/agripalmec-plataforma-de-datos/app-campo.jpg" alt="Data entry screen of the Agripalmec field app on a phone" loading="lazy" width="1600" height="980" />
  <figcaption>The field app: supervisors log the work where it happens, even with no signal.</figcaption>
</figure>

**How it works now.** The field supervisor logs the work where it happens, the office reviews and approves, the system runs the calculations, and management signs off at the end. Nobody re-types what's already been entered once.

**Reports by chatting with AI.** Managers add the Agripalmec MCP connector to Claude and ask the way they'd ask an analyst. For example: "How much did we harvest in this division in September, and what did labor cost?" The AI queries the platform in that moment and responds with the report or chart. The connector is read-only, can't see personal data, and never replaces the system as the official source for payments.


<figure>
  <img src="/casos/agripalmec-plataforma-de-datos/conector-ia.jpg" alt="Example of a plain-language query through the MCP connector" loading="lazy" width="1600" height="1042" />
  <figcaption>How you query it: ask in plain language, the AI reads the platform and answers with the same data as the console.</figcaption>
</figure>

The most visible savings are in the office: data entry of labor records alone came to about 40 hours a month, based on an estimate using the real 2025 volume. On top of that, the manual assembly of calculations and the monthly exports are gone too.

The platform has been in production since October 2026.
