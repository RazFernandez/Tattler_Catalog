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

## 🧩 Step-by-Step Guide to Connecting to MongoDB Atlas via CLI

This guide explains the process shown in the command-line interface (CLI) for setting up and connecting to a new MongoDB Atlas cluster.

<img width="1184" height="933" alt="image" src="https://github.com/user-attachments/assets/6e83da5d-f37e-421b-8aac-5b836ec677a2" />

---

### 🪜 Step 1: Initiating the Setup
The process begins with the `atlas setup` command. This command starts an interactive configuration wizard to create and configure a new MongoDB Atlas cluster directly from your terminal.

```bash
miguelfzgz@DESKTOP-2OJKOG6:~/technoready/Tattler_Catalog$ atlas setup
```

---

### 🔐 Step 2: Authentication
To create a cluster, you must first log into your MongoDB Atlas account.

- **Authentication Type:** You selected `UserAccount` to log in.  
- **Verification Code:** The CLI generates a unique, one-time code (e.g., `83H8-HQW7`) and a URL.  
- **Browser Login:** You are prompted to open the URL in a web browser, where you enter the code to verify your identity and authorize the Atlas CLI.  
- **Confirmation:** After successful verification, the CLI confirms you are logged in:

```
Successfully logged in as miguelraz2002@gmail.com
```

---

### ⚙️ Step 3: Profile Configuration
Next, you set up your default working environment for the Atlas CLI.

- **Default Organization/Project:** You chose a default organization to work within.  
- **Default Output:** You set the output format for CLI commands to `json`.

---

### 🧱 Step 4: Cluster Creation
You chose the default option to create a free-tier cluster with standard settings.

- **Deployment:** The CLI begins creating a new cluster named `Cluster46073` on AWS in the `US_EAST_1` region.  
- **IP Access:** It automatically configured the cluster to only allow connections from your current IP address (`201.151.241.241`) for security.  
- **Sample Data:** The setup includes loading sample datasets into your cluster, which is useful for testing.

---

### 🔑 Step 5: Retrieving Credentials
Once the cluster is created, the CLI provides the essential credentials for your new database user.

- **Database User Username:** `Cluster46073`  
- **Database User Password:** `RGBsRWptWnNe`  

> ⚠️ **Important:** These credentials are required to connect to your database. They should be stored in a secure location.

---

### 🌐 Step 6: Getting the Connection String
The CLI displays the connection string, which is the address used by applications to connect to your cluster.

```
Connection String: mongodb+srv://cluster46073.mmufimh.mongodb.net
```

You will combine this string with your credentials to form the full connection URI.

---

### 💻 Step 7: Connecting with the MongoDB Shell (mongosh)
Finally, you chose to connect to your new cluster using `mongosh`, the modern MongoDB Shell.

- **Connection:** The shell uses your credentials and connection string to establish a connection.  
- **Success:** The final output confirms you are connected to your MongoDB database (version 8.0.14) using Mongosh (version 2.5.8).

```
Connecting to:         mongodb+srv://<credentials>@cluster46073.mmufimh.mongodb.net/?appName=mongosh+2.5.8
Using MongoDB:         8.0.14
Using Mongosh:         2.5.8
```

---

## 💬 Why This Method Was Chosen

We opted for this setup process for a few key reasons:

- **⚙️ Automation:** Using the Atlas CLI automates the entire cluster creation and configuration process, making it faster and less prone to manual error.  
- **💰 Suitability of Free Tier:** MongoDB Atlas offers a generous free tier that is perfectly tailored for the scale of this project, providing a robust database solution without initial costs.  
- **🌍 Accessibility and Monitoring:** As a cloud-based service, Atlas allows our team to access and monitor the database from multiple devices, ensuring better collaboration and oversight during development.
