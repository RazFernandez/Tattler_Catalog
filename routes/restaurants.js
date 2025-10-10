import express from "express";
import db from "../db/connection.js";
import { ObjectId } from "mongodb";

// router is an instance of the express router.
const router = express.Router();

// This section gets a list of all restaurants.
router.get("/", async (req, res) => {
    try {
        let collection = await db.collection("restaurants");
        let results = await collection.find({}).toArray();
        res.status(200).send(results);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching restaurants");
    }
});

// This section gets a single restaurant by id.
router.get("/:id", async (req, res) => {
    try {
        let collection = await db.collection("restaurants");
        let query = { _id: new ObjectId(req.params.id) };
        let result = await collection.findOne(query);

        if (!result) {
            res.status(404).send("Restaurant not found");
        } else {
            res.status(200).send(result);
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching restaurant");
    }
});

// This section creates a new restaurant.
router.post("/", async (req, res) => {
    try {
        // Construct the new restaurant object from the request body
        let newRestaurant = {
            name: req.body.name,
            description: req.body.description,
            cuisineType: req.body.cuisineType,
            location: req.body.location, // Expecting an object like { type: "Point", coordinates: [...] }
            address: req.body.address,
            isUpToDate: true,
            lastUpdated: new Date(),
            averageRating: 0, // Initialize with default values
            ratingsCount: 0,
            comments: [],
        };

        let collection = await db.collection("restaurants");
        let result = await collection.insertOne(newRestaurant);
        res.status(201).send(result);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error adding restaurant");
    }
});

// This section updates a restaurant by id.
router.patch("/:id", async (req, res) => {
    try {
        const query = { _id: new ObjectId(req.params.id) };

        // Define the fields to update
        const updates = {
            $set: {
                name: req.body.name,
                description: req.body.description,
                cuisineType: req.body.cuisineType,
                location: req.body.location,
                address: req.body.address,
                isUpToDate: true, // Mark as updated
                lastUpdated: new Date(),
            },
        };

        let collection = await db.collection("restaurants");
        let result = await collection.updateOne(query, updates);

        if (result.matchedCount === 0) {
            return res.status(404).send("Restaurant not found");
        }

        res.status(200).send(result);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating restaurant");
    }
});

// This section deletes a restaurant by id.
router.delete("/:id", async (req, res) => {
    try {
        const query = { _id: new ObjectId(req.params.id) };
        const collection = db.collection("restaurants");
        let result = await collection.deleteOne(query);

        if (result.deletedCount === 0) {
            return res.status(404).send("Restaurant not found");
        }

        res.status(200).send(result);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting restaurant");
    }
});

export default router;