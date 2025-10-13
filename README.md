# 🍽️ Tattler Restaurant Directory Transformation

## 📚 Table of Contents
- [🏢 Client](#-client)
- [⚠️ Social Problematic](#-social-problematic)
- [🌎 Vision](#-vision)
- [💡 Proposed Solution](#-proposed-solution)
- [🗓️ Project Timeline](#-project-timeline)
- [🎯 Expected Outcome](#-expected-outcome)
- [🏗️ Project Structure](#-project-structure)
- [🧩 Step-by-Step Guide to Connecting to MongoDB Atlas via CLI](#-step-by-step-guide-to-connecting-to-mongodb-atlas-via-cli)
- [💬 Why This Method Was Chosen](#-why-this-method-was-chosen)

---

## 🏢 Client
**Tattler (Mexican National Restaurant Directory Company)**

---

## ⚠️ Social Problematic
Tattler is facing a significant drop in user traffic because its core restaurant directory is outdated and lacks personalized features. The legacy platform relies on non-dynamic data management, leading to inefficiencies, stagnant content, and a poor user experience. Without an overhaul, Tattler risks losing relevance in the digital culinary space.

---

## 🌎 Vision
The project aims to transform the Tattler platform into an application that offers users a personalized and dynamic culinary experience based on up-to-date data and individual preferences. This will be achieved by migrating the data structure to MongoDB (JSON format) and developing a powerful RESTful API for real-time interaction.

---

## 💡 Proposed Solution
The solution involves a three-phase development process.

**Software Developer:** Elian  
**Project Manager:** Alejandra  

**Technology Stack:** Express.js (API Framework), MongoDB (Database)

---

## 🗓️ Project Timeline

### **Phase 1: Database Setup**
**Sprint 1 (Oct 7):**  
Set up the MongoDB database and define the data model, including collections and indexes. Establish the project's version control by configuring the GitHub repository and documenting the basic structure and import process.

### **Phase 2: Core API Development**
**Sprint 2 (Oct 8–9):**  
Develop the foundation of the RESTful API using Express.js. Implement the core CRUD operations for reading and registering restaurant data, ensuring data integrity through validation. All functionalities must be tested and documented via Postman.

### **Phase 3: Advanced Features**
**Sprint 3 (Oct 10–12):**  
Develop the new, personalized functionalities for the API. Implement powerful search by keyword and multi-criteria filtering (e.g., cuisine type and rating) to provide users with dynamic content and finalize testing and documentation.

---

## 🎯 Expected Outcome
This transformation will ensure the directory remains current, allows for the planned addition of features like comments and ratings, and ultimately drives traffic and innovation for Tattler.

---

## 🏗️ Project Structure

The following structure organizes the key components of the Tattler transformation project, ensuring modularity, scalability, and clarity throughout the development process:

| Folder | Description |
|--------|--------------|
| **data/** | Contains the CSV files used for initial data import into the MongoDB database. These files represent the raw source data for restaurants, users, and other directory information. |
| **database/** | Stores local backups of the MongoDB database for versioning and recovery purposes. Useful for testing and maintaining data consistency across environments. |
| **docs/** | Includes project documentation, such as database schemas, API endpoints, setup guides, and process overviews. Serves as a reference for developers and stakeholders. |
| **scripts/** | Contains automation scripts—such as shell scripts for importing CSV files or restoring backups—to streamline repetitive database operations and deployment tasks. |
| **server/** | Houses the Express.js backend, including controllers, models, and routes that manage API logic and database interactions. This is the core component of the Tattler RESTful API. |

---
