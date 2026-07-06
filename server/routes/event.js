const express = require("express");
const router = express.Router();

const Event = require("../models/Event");

// ================= CREATE EVENT =================
router.post("/", async (req, res) => {
  try {
    const { title, description, date, time, location } = req.body;

    const newEvent = new Event({
      title,
      description,
      date,
      time,
      location,
    });

    await newEvent.save();

    res.status(201).json({
      message: "Event Created Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// ================= GET ALL EVENTS =================
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();

    res.status(200).json(events);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// ================= UPDATE EVENT =================
router.put("/:id", async (req, res) => {
  try {
    const { title, description, date, time, location } = req.body;

    await Event.findByIdAndUpdate(req.params.id, {
      title,
      description,
      date,
      time,
      location,
    });

    res.status(200).json({
      message: "Event Updated Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// ================= DELETE EVENT =================
router.delete("/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Event Deleted Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;