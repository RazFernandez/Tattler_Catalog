import express from "express";
import db from "../db/connection.js";
import { ObjectId } from "mongodb";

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

// This section gets restaurants by cuisine type.
router.get("/cuisine/:type", async (req, res) => {
    try {
        const cuisineType = req.params.type;
        let collection = await db.collection("restaurants");
        let results = await collection.find({ cuisineType: cuisineType }).toArray();
        res.status(200).send(results);
    } catch (err) {
        console.error(err);
        res.status(500).send(`Error fetching ${req.params.type} restaurants`);
    }
});

// Get restaurants by minimum average rating
router.get("/rating/:minRating", async (req, res) => {
    try {
        const minRating = parseFloat(req.params.minRating);
        if (isNaN(minRating)) {
            return res.status(400).send("Invalid rating format. Please provide a number.");
        }
        let collection = await db.collection("restaurants");
        const query = { averageRating: { $gte: minRating } };
        let results = await collection.find(query).toArray();
        res.status(200).send(results);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching restaurants by rating");
    }
});

// **NEW ROUTE: Get restaurants by price level**
router.get("/price/:level", async (req, res) => {
    try {
        const priceLevel = req.params.level;

        // Validate the price level to ensure it's one of the allowed values
        if (!['$', '$$', '$$$'].includes(priceLevel)) {
            return res.status(400).send("Invalid price level. Use '$', '$$', or '$$$'.");
        }

        let collection = await db.collection("restaurants");
        const query = { price: priceLevel };
        let results = await collection.find(query).toArray();

        res.status(200).send(results);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching restaurants by price");
    }
});

// Search for a restaurant by name
router.get("/query/:searchTerm", async (req, res) => {
    try {
        const searchTerm = req.params.searchTerm;
        let collection = await db.collection("restaurants");
        const query = { name: { $regex: `^${searchTerm}`, $options: 'i' } };
        let results = await collection.find(query).toArray();
        res.status(200).send(results);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error searching for restaurants");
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

// This section creates a new restaurant
router.post("/", async (req, res) => {
    try {
        const price = req.body.price;
        if (!['$', '$$', '$$$'].includes(price)) {
            return res.status(400).send("Invalid price value. Use '$', '$$' or '$$$'.");
        }
        let newRestaurant = {
            name: req.body.name,
            description: req.body.description,
            cuisineType: req.body.cuisineType,
            price: price,
            location: req.body.location,
            address: req.body.address,
            isUpToDate: true,
            lastUpdated: new Date(),
            averageRating: 0,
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

// This section updates a restaurant by id
router.patch("/:id", async (req, res) => {
    try {
        const query = { _id: new ObjectId(req.params.id) };
        const updates = {
            $set: {
                name: req.body.name,
                description: req.body.description,
                cuisineType: req.body.cuisineType,
                price: req.body.price,
                location: req.body.location,
                address: req.body.address,
                isUpToDate: true,
                lastUpdated: new Date(),
            },
        };

        // If price is being updated, validate it
        if (req.body.price && !['$', '$$', '$$$'].includes(req.body.price)) {
            return res.status(400).send("Invalid price value. Use '$', '$$', or '$$$'.");
        }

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

// This section deletes a restaurant by id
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