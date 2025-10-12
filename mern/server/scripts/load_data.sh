#!/bin/bash
# Script to load data into MongoDB Atlas using mongoimport
# Ensure you have the MongoDB Database Tools installed and configured

# Load user data
mongoimport mongodb+srv://Cluster46073:1234@cluster46073.mmufimh.mongodb.net/tattler --collection users --type=csv ../data/user-data.csv --headerline

# Load restaurant data
mongoimport mongodb+srv://Cluster46073:1234@cluster46073.mmufimh.mongodb.net/tattler --collection restaurants --type=csv ../data/restaurant-data.csv --headerline

echo "Data import completed."