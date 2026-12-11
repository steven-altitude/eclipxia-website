---
title: "Morat's Tour, Written and Lit Up by Its Fans"
seoTitle: "Morat: Live Concert Platform for Fans"
es: "morat-recuerdos-y-colores"
client: "Morat"
sector: "Live music"
summary: "A platform for the Ya Es Mañana tour: fans leave their memory from a QR code and, with the Colors Experience, turn their phones into part of the show, synced by production."
order: 1
services: ["Custom platforms", "Real time", "Live experiences"]
metrics:
  - value: "52,404"
    label: "memories submitted by fans on the tour"
  - value: "39,304"
    label: "unique fans registered"
  - value: "11,277"
    label: "color picks in the first three shows"
  - value: "2,654/s"
    label: "submissions per second handled in load tests"
aiBuild: "The whole platform was built with AI engineering agents that also ran the migrations, deployments, and load tests. The first version was in production the day after the quote, and the Colors Experience was up and running the same day it was requested, a week ahead of the committed date."
aiUse: "There's no visible AI in the fan experience, and that's on purpose: in a stadium, what matters is that it loads instantly and doesn't fail. Where Morat does feel it is in turnaround speed: new questions for each city, songs, and effects for each date get adjusted in hours, because the same team of agents that built the platform maintains it throughout the tour."
image: "/casos/morat-recuerdos-y-colores/colores.jpg"
imageAlt: "Audience phones lit up in green, white, and red with the Colors Experience"
---

## The challenge and the goal

Morat went on tour with the **YEM World Tour, Ya Es Mañana 2026-2027**, and wanted every show to have a moment of its own for its fans. The band had done a similar activation on a previous tour and knew the risk: at a concert, thousands of people submit at the same time, from the same venue WiFi and with a saturated signal. The requirement was clear: handle thousands of simultaneous submissions without crashing.

Then came a second request. At the big shows, the crowd lights up with colored LED wristbands, but the cost isn't justified at smaller dates. The question was whether the same effect could be pulled off with just the audience's phones: scan a QR code, pick a song, and have the screen turn that color.

## Eclipxia's approach

We designed for the worst minute of the concert, not the average one. The fan just types, and the page is served from the content delivery network, so real-time resources are reserved for the production team. Before the first date, we put the platform through **10,000 simultaneous submissions with zero errors**, and what that test exposed got fixed: for example, the per-connection limit was blocking lots of fans who shared the venue's WiFi, and we swapped it for a per-phone control.

For the colors we applied the same logic: the color is resolved on each fan's phone, not on a server. That way the system holds up under a full stadium no matter how many people are connected.

## The solution

**Live memories.** The fan scans the QR code, leaves their name and a 120-character memory, and sees an animation in the tour's visual style. Production moderates the messages in a panel built to work in the middle of a show: instant search across the entire database, one-click copy, screen clearing between dates, and a different question for each city. The visuals team pulls the text directly for the stage screens.

<figure>
  <img src="/casos/morat-recuerdos-y-colores/fan.jpg" alt="Fan form for leaving a memory and the song menu for the Colors Experience" loading="lazy" width="1600" height="1000" />
  <figcaption>What the fan sees: their memory for the show screen and the song pick. Active date: Mexico.</figcaption>
</figure>

**Colors Experience.** The fan picks one of three songs and their whole screen takes on that color: yellow, blue, or red. The screen stays on, and the page nudges people to turn up the brightness. From the console, production takes control in director mode:

- **Synced color:** forces one color on every phone at the same time, accurate to a tenth of a second, because each phone syncs its clock with the server.
- **In-phase effects:** solid, pulse, or flash, with every phone beating together.
- **Giant messages:** the city name over the color, full screen.
- **Live count:** which song is winning, minute by minute.


<figure>
  <img src="/casos/morat-recuerdos-y-colores/colores.jpg" alt="Three phones in green, white, and red, the colors of each song" loading="lazy" width="1600" height="1000" />
  <figcaption>One color per song. At the Mexico date, the colors of the flag.</figcaption>
</figure>

The result is a stadium that lights up all at once, with no extra hardware. In its first three shows, the crowd made more than 11,000 color picks.
