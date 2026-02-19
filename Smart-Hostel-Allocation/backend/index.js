const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let rooms = [];

const PORT = 5000;

// Root route
app.get("/", (req, res) => {
  res.send("Smart Hostel Allocation Backend Running");
});

// Add Room
app.post("/add-room", (req, res) => {
  const { roomNo, capacity, hasAC, hasAttachedWashroom } = req.body;

  if (!roomNo || !capacity || capacity <= 0) {
    return res.status(400).json({ message: "Invalid input data" });
  }

  const existingRoom = rooms.find(room => room.roomNo === roomNo);
  if (existingRoom) {
    return res.status(400).json({ message: "Room already exists" });
  }

  const newRoom = {
    roomNo,
    capacity: Number(capacity),
    hasAC: Boolean(hasAC),
    hasAttachedWashroom: Boolean(hasAttachedWashroom)
  };

  rooms.push(newRoom);

  res.status(201).json({
    message: "Room added successfully",
    room: newRoom
  });
});

// View All Rooms
app.get("/rooms", (req, res) => {
  res.json(rooms);
});

// Search Rooms
app.get("/search", (req, res) => {
  const { minCapacity, needsAC, needsWashroom } = req.query;

  const filteredRooms = rooms.filter(room => {
    return (
      room.capacity >= Number(minCapacity || 0) &&
      (needsAC === "true" ? room.hasAC : true) &&
      (needsWashroom === "true" ? room.hasAttachedWashroom : true)
    );
  });

  res.json(filteredRooms);
});

// Allocate Room
app.post("/allocate", (req, res) => {
  const { students, needsAC, needsWashroom } = req.body;

  if (!students || students <= 0) {
    return res.status(400).json({ message: "Invalid number of students" });
  }

  const suitableRooms = rooms.filter(room => {
    return (
      room.capacity >= Number(students) &&
      (needsAC === true ? room.hasAC === true : true) &&
      (needsWashroom === true ? room.hasAttachedWashroom === true : true)
    );
  });

  if (suitableRooms.length === 0) {
    return res.json({ message: "No room available" });
  }

  suitableRooms.sort((a, b) => a.capacity - b.capacity);

  const allocatedRoom = suitableRooms[0];

  res.json({
    message: "Room allocated successfully",
    room: allocatedRoom
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
