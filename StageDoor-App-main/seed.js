import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("shows.db");

const schema = readFileSync("schema.sql", "utf8");
db.exec(schema);

const insert = db.prepare(
  "INSERT INTO shows (showId, showTitle, theatreCompany, theatreVenue, showType, auditionStartDate, auditionEndDate, auditionStartTime, auditionEndTime, auditionInfo, website) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
);

insert.run(
  1,
  "Once Upon A Mattress",
  "Cincinnati Landmark Productions",
  "Covedale Center for the Performing Arts",
  "Musical",
  "2027-01-16",
  "2027-01-17",
  "7:00 PM",
  "9:00 PM",
  "Please prepare a 32-bar cut of a song and bring sheet music.",
  "https://www.cincinnatilandmarkproductions.com/CCPA/Auditions.aspx",
);
insert.run(
  2,
  "War of the Worlds",
  "The Lamplight Theatre",
  "Madeira Silverwood Presbytarian Church",
  "Radio Show",
  "2026-11-9",
  "2027-11-11",
  "7:30 PM",
  "9:30 PM",
  "As a radio show, vocal ability will be the key part of the roles.",
  "https://m.signupgenius.com/#!/showSignUp/10C0B44A9AA29A2FCCF8-66629692-auditions?useFullSite=false",
);

insert.run(
  3,
  "Company",
  "Mason Community Players",
  "Mason Community Playhouse",
  "Musical",
  "2026-11-14",
  "2026-11-15",
  "12:00 PM",
  "2:00 PM",
  "Cold readings from the script. Prepare 16-32 bars of a musical theatre song. An accompanist will be provided. Additional auditions November 15 and 16.",
  "https://www.masonplayers.org/j30/index.php?catid=2&id=513%3Apage-233&view=article",
);

insert.run(
  4,
  "Singin' in the Rain",
  "Footlighters, Inc.",
  "Stained Glass Theatre",
  "Musical",
  "2026-12-06",
  "2026-12-07",
  "5:30 PM",
  "9:00 PM",
  "Prepare a 32-bar Golden Age song that is not from the show. Bring printed sheet music, headshot, and theatrical resume. Dance audition included. Must be at least 18. Additional auditions December 7.",
  "https://www.footlighters.org/auditions",
);

insert.run(
  5,
  "The Music Man",
  "The Carnegie",
  "Eva G. Farris Education Center",
  "Musical",
  "2026-12-05",
  "2026-12-06",
  "10:00 AM",
  "6:00 PM",
  "Auditions by appointment. Prepare one 16-32 bar cut. Bring a printed headshot and resume. An accompanist will be provided. Video auditions due November 15.",
  "https://thecarnegie.com/auditions/",
);

insert.run(
  6,
  "School of Rock: The Musical",
  "Cincinnati Music Theatre",
  "First United Church of Christ",
  "Musical",
  "2026-12-12",
  "2026-12-13",
  "1:00 PM",
  "6:00 PM",
  "Combined auditions for School of Rock and It's a Small World. Seeking adult and youth performers. Additional audition date December 13. Invited callbacks December 15 from 7:00 PM to 10:00 PM.",
  "https://cincinnatimusictheatre.org/upcoming-auditions/",
);

console.log("Seeded shows.db with 6 shows.");
