import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = 3000;
const publicDirectory = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "public",
);

app.use(express.json());
app.use(express.static(publicDirectory));

app.get("/register", (req, res) => {
  res.sendFile(path.join(publicDirectory, "register.html"));
});

app.get("/rules", (req, res) => {
  res.sendFile(path.join(publicDirectory, "rules.html"));
});

const events = [
  {
    id: 1,
    name: "Web Dev Bootcamp",
    club: "Coding Club",
    category: "Technical",
    fee: 200,
    seatsLeft: 30,
  },
  {
    id: 2,
    name: "Photography Walk",
    club: "Photo Club",
    category: "Cultural",
    fee: 100,
    seatsLeft: 0,
  },
  {
    id: 3,
    name: "24-Hour Hackathon",
    club: "Coding Club",
    category: "Technical",
    fee: 300,
    seatsLeft: 12,
  },
];

app.get("/events", (req, res) => {
  res.status(200).json(events);
});

app.get("/events/:id", (req, res) => {
  const event = events.find((item) => item.id === Number(req.params.id));

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  return res.status(200).json(event);
});

app.post("/events", (req, res) => {
  const { id, name, club, category, fee, seatsLeft } = req.body ?? {};

  if (
    id === undefined ||
    !name ||
    !club ||
    !category ||
    fee === undefined ||
    seatsLeft === undefined
  ) {
    return res.status(400).json({ message: "All event fields are required" });
  }

  if (typeof fee !== "number" || !Number.isFinite(fee) || fee <= 0) {
    return res.status(400).json({ message: "Fee must be a positive number" });
  }

  if (events.some((event) => event.id === id)) {
    return res.status(409).json({ message: "Event id already exists" });
  }

  const event = { id, name, club, category, fee, seatsLeft };
  events.push(event);

  return res.status(201).json({
    message: "Event added successfully",
    event,
  });
});

app.put("/events/:id", (req, res) => {
  const event = events.find((item) => item.id === Number(req.params.id));

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const { id, ...updates } = req.body ?? {};
  Object.assign(event, updates);

  return res.status(200).json({
    message: "Event updated successfully",
    event,
  });
});

app.delete("/events/:id", (req, res) => {
  const eventIndex = events.findIndex(
    (item) => item.id === Number(req.params.id),
  );

  if (eventIndex === -1) {
    return res.status(404).json({ message: "Event not found" });
  }

  const [event] = events.splice(eventIndex, 1);
  return res.status(200).json({
    message: "Event deleted successfully",
    event,
  });
});

app.post("/events/:id/register", (req, res) => {
  const event = events.find((item) => item.id === Number(req.params.id));
  const { name, email } = req.body ?? {};
  const hasStudentDetails = name !== undefined || email !== undefined;

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (
    hasStudentDetails &&
    (typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim())
  ) {
    return res.status(400).json({
      message: "Provide both a student name and email address",
    });
  }

  if (
    hasStudentDetails &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return res.status(400).json({
      message: "Provide a valid student name and email address",
    });
  }

  if (event.seatsLeft <= 0) {
    return res.status(400).json({ message: "No seats left for this event" });
  }

  event.seatsLeft -= 1;
  const response = {
    message: "Registration successful",
    event,
  };

  if (hasStudentDetails) {
    response.registration = {
      studentName: name.trim(),
      studentEmail: email.trim(),
      eventId: event.id,
      eventName: event.name,
    };
  }

  return res.status(200).json(response);
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(error);
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
