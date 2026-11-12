DROP TABLE IF EXISTS shows;

CREATE TABLE shows (
  showId INTEGER PRIMARY KEY,
  showTitle TEXT NOT NULL,
  theatreCompany TEXT NOT NULL,
  theatreVenue TEXT NOT NULL,
  showType TEXT NOT NULL,
  auditionDate TEXT NOT NULL,
  auditionTime TEXT,
  auditionInfo TEXT,
  website TEXT
);
