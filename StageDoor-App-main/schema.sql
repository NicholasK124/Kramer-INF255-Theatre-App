DROP TABLE IF EXISTS shows;

CREATE TABLE shows (
  showId INTEGER PRIMARY KEY,
  showTitle TEXT NOT NULL,
  theatreCompany TEXT NOT NULL,
  theatreVenue TEXT NOT NULL,
  showType TEXT NOT NULL,
  auditionStartDate TEXT NOT NULL,
  auditionEndDate TEXT NOT NULL,
  auditionStartTime TEXT,
  auditionEndTime TEXT,
  auditionInfo TEXT,
  website TEXT
);
