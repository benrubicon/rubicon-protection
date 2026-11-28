/**
 * Ridgefield amphitheater venue-security work, 2016 through June 2022.
 * Headliners are limited to the list Ben confirmed on Nov 28, 2026.
 * Do not add support acts, attendance, or client names.
 */
export const eventVenueSecurity = {
  heading: "Event Venue Security",
  venue:
    "Sunlight Supply Amphitheater / RV Inn Style Resorts Amphitheater (now Cascades Amphitheater)",
  place: "Ridgefield, Washington",
  period: "2016 through June 2022",
  intro:
    "Rubicon provided venue security staffing at Sunlight Supply Amphitheater / RV Inn Style Resorts Amphitheater (now Cascades Amphitheater) in Ridgefield, Washington, from 2016 through June 2022. The 2020 season was cancelled for COVID. Headliners staffed during those seasons are listed below.",
  seasons: [
    {
      year: "2016",
      artists: [
        "The Cure",
        "The Chicks",
        "Don Henley",
        "Journey",
        "Heart/Joan Jett/Cheap Trick",
        "5 Seconds of Summer",
        "Snoop Dogg & Wiz Khalifa",
        "Counting Crows",
        "Prophets of Rage",
        "Black Sabbath",
        "Blink-182",
      ],
    },
    {
      year: "2017",
      artists: [
        "Future",
        "Styx/REO Speedwagon",
        "Train",
        "Counting Crows & Matchbox Twenty",
        "Incubus",
        "OneRepublic",
        "Nickelback",
        "Lady Antebellum",
        "Jason Aldean",
        "Florida Georgia Line",
      ],
    },
    {
      year: "2018",
      artists: [
        "Kendrick Lamar",
        "Pentatonix",
        "Chris Stapleton",
        "G-Eazy",
        "Slayer farewell",
        "Rod Stewart",
        "Alice in Chains",
      ],
    },
    {
      year: "2019",
      artists: [
        "Train & Goo Goo Dolls",
        "Brad Paisley",
        "Santana",
        "Beck",
        "Lynyrd Skynyrd",
        "Shinedown",
        "Wiz Khalifa",
        "ZZ Top",
        "Blink-182 & Lil Wayne",
        "Heart",
        "Dave Matthews Band",
        "Breaking Benjamin",
      ],
    },
    {
      year: "2020",
      note: "Season cancelled for COVID.",
      artists: [],
    },
    {
      year: "2021",
      artists: [
        "KISS",
        "The Doobie Brothers",
        "Jonas Brothers",
        "The Black Crowes",
        "Jason Aldean",
        "Alanis Morissette",
        "Luke Bryan",
      ],
    },
    {
      year: "2022",
      note: "Staffed through June.",
      artists: ["Chris Stapleton", "Stevie Nicks"],
    },
  ],
} as const;
