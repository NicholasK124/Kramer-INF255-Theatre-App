import express from "express";
import { DatabaseSync } from "node:sqlite";

const app = express();
const port = 3000;
const db = new DatabaseSync("shows.db");

app.use(express.json());

// Homepage
app.get("/", (req, res) => {
  console.log(req.method, req.url);
  res.send("Welcome to StageDoor!");
});

// Retrieve all audition listings
app.get("/api/shows", (req, res) => {
  const shows = db.prepare("SELECT * FROM shows").all();
  res.json(shows);
});

// Retrieve one audition listing by ID
app.get("/api/shows/:id", (req, res) => {
  const id = Number(req.params.id);

  const show = db.prepare("SELECT * FROM shows WHERE showId = ?").get(id);

  if (!show) {
    res.status(404).json({ error: "Show not found" });
    return;
  }

  res.json(show);
});

// Add a new audition listing
app.post("/api/shows", (req, res) => {
  const showTitle = req.body.showTitle;
  const theatreCompany = req.body.theatreCompany;
  const theatreVenue = req.body.theatreVenue;
  const showType = req.body.showType;
  const auditionStartDate = req.body.auditionStartDate;
  const auditionEndDate = req.body.auditionEndDate;
  const auditionStartTime = req.body.auditionStartTime || "";
  const auditionEndTime = req.body.auditionEndTime || "";
  const auditionInfo = req.body.auditionInfo || "";
  const website = req.body.website || "";

  // Check required fields
  if (
    !showTitle?.trim() ||
    !theatreCompany?.trim() ||
    !theatreVenue?.trim() ||
    !showType?.trim() ||
    !auditionStartDate?.trim() ||
    !auditionEndDate?.trim() ||
    !auditionStartTime?.trim() ||
    !auditionEndTime?.trim()
  ) {
    res.status(400).json({
      error: "Please complete all required fields.",
    });
    return;
  }

  // Insert the new show into the database
  db.prepare(
    `INSERT INTO shows (
      showTitle,
      theatreCompany,
      theatreVenue,
      showType,
      auditionStartDate,
      auditionEndDate,
      auditionStartTime,
      auditionEndTime,
      auditionInfo,
      website
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    showTitle,
    theatreCompany,
    theatreVenue,
    showType,
    auditionStartDate,
    auditionEndDate,
    auditionStartTime,
    auditionEndTime,
    auditionInfo,
    website,
  );

  res.status(201).json({
    message: "Added " + showTitle + ".",
  });
});

//Adding the delete function
app.delete("/api/shows/:id", (req, res) => {
  const id = Number(req.params.id);

  const result = db.prepare("DELETE FROM shows WHERE showId = ?").run(id);

  if (result.changes === 0) {
    res.status(404).json({ error: "Audition not found." });
    return;
  }

  res.json({ message: "Successfully deleted with ID" + id + "." });
});

// Start the server
app.listen(port, () => {
  console.log(`StageDoor server running at http://localhost:${port}`);
});
