# 🍽️ Tattler Restaurant Directory Transformation

## 📚 Table of Contents
- [🏢 Client](#-client)
- [⚠️ Social Problematic](#-social-problematic)
- [🌎 Vision](#-vision)
- [💡 Proposed Solution](#-proposed-solution)
- [🗓️ Project Timeline](#-project-timeline)
- [🎯 Expected Outcome](#-expected-outcome)
- [🏗️ Project Structure](#-project-structure)
- [📚 Documentation Links](#-documentation-links)

---

## Video Demostration
https://github.com/user-attachments/assets/1a927beb-4630-4336-b469-cb2d370dada2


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

**Technology Stack:** React.js (Frontend), Express.js (API Framework), MongoDB (Database)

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

```
Tattler_Catalog/
├── mern/                    # Monolithic MERN application
│   ├── client/             # React frontend application
│   │   ├── public/         # Static files and assets
│   │   ├── src/            # React source code (components, pages, styles)
│   │   ├── package.json    # Frontend dependencies
│   │   └── ...             # Standard React project structure
│   │
│   └── server/             # Express.js backend
│       ├── controllers/    # Business logic and request handlers
│       ├── models/         # MongoDB data models and schemas
│       ├── routes/         # API endpoint definitions
│       ├── db/             # MongoDB connection configuration
│       ├── package.json    # Backend dependencies
│       └── server.js       # Main server entry point
│
├── data/                   # CSV files for initial data import
├── database/               # Local MongoDB backups for versioning
├── docs/                   # Project documentation and guides
└── scripts/                # Automation scripts for database operations
```

### Folder Descriptions

| Folder | Description |
|--------|--------------|
| **mern/** | Root folder containing the complete MERN stack application (MongoDB, Express.js, React, Node.js) |
| **mern/client/** | Contains the React frontend project with typical React structure including components, pages, and styling |
| **mern/client/src/** | Core React application code - the user-facing webpage and interface |
| **mern/server/** | Houses the Express.js backend with controllers, models, and routes that manage API logic and database interactions |
| **mern/server/db/** | MongoDB connection configuration and database initialization scripts |
| **mern/server/routes/** | API endpoint definitions and routing logic for the Express.js framework |
| **data/** | Contains CSV files used for initial data import into MongoDB (raw source data for restaurants and directory information) |
| **database/** | Stores local backups of the MongoDB database for versioning and recovery purposes |
| **docs/** | Comprehensive project documentation including schemas, API endpoints, setup guides, and process overviews |
| **scripts/** | Automation scripts for importing CSV files, restoring backups, and streamlining database operations |

---

## 📚 Documentation Links

Quick access to all project documentation and resources:

- 📡 **[Guide to Connecting to MongoDB Atlas via CLI](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/Guide%20to%20Connecting%20to%20MongoDB%20Atlas%20via%20CLI.md)** - Step-by-step instructions for CLI database connection
- 🧾 **[Invoice](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/Invoice.md)** - Project billing and cost documentation
- 📊 **[User Case Diagram](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/Tattler_User_Case.png)** - Visual representation of system interactions and user flows
- 📖 **[User Manual](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/User_Manual.md)** - Complete guide for end users on how to use the platform
- 🔌 **[API Documentation](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/api_documentation.md)** - Detailed API endpoints, request/response formats, and examples
- 💾 **[Database Backup Guide](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/database_backup.md)** - Instructions for backing up and restoring the MongoDB database
- 🗂️ **[Database Schema](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/database_model.md)** - MongoDB collections structure and data models
- 📥 **[Import CSV Data into MongoDB](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/import_data_database.md)** - Guide for importing initial data from CSV files

---

## 🚀 Getting Started

To get started with the Tattler project, please refer to the documentation links above. The User Manual provides step-by-step instructions for using the platform, while the API Documentation is essential for developers working with the backend services.

---

**Made with ❤️ by the Tattler Team**
