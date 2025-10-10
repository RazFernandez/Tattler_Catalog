# 🚀 MongoDB CSV Data Import Guide

This guide explains how to import CSV data into your **MongoDB Atlas** database using the `mongoimport` command-line tool.  

---

## 🧰 Prerequisites: Getting Ready for Import

Before you can import any data, make sure you’ve got the essentials covered — think of it like getting your keys before moving into your new digital home. 🔑

### 1. MongoDB Atlas Account  
You must have an **active MongoDB Atlas account** and an existing cluster. This acts as your database’s cloud environment.

### 2. MongoDB Database Tools  
The `mongoimport` utility is **not included** with the default MongoDB installation. You need to install the **MongoDB Database Tools** separately on the machine where you’ll run the import.

### 3. Add Your IP Address  
MongoDB Atlas uses IP whitelisting to protect your cluster. You must **add your local IP address** to the Atlas IP Access List before connecting.

Steps:  
1. Go to **Atlas Cluster → Network Access → Add IP Address**.  
2. Choose **"Add Current IP Address"** for a quick setup.

</br>
<img width="1671" height="427" alt="image" src="https://github.com/user-attachments/assets/0eb9c178-af10-412c-9f26-5722a645b4e0" />


---

## 💡 Understanding the `mongoimport` Command

Let’s break down the command so you understand exactly what happens when you send your data to the cloud.

### Example Command
```bash
mongoimport mongodb+srv://Cluster46073:1234@cluster46073.mmufimh.mongodb.net/tattler --collection users --type=csv user-data.csv --headerline
```

### Command Breakdown

| Component | Description |
|------------|--------------|
| **mongoimport** | The name of the tool being used to import data into MongoDB. |
| **mongodb+srv://.../tattler** | The unique connection string (URI) for your MongoDB Atlas database. |
| **Cluster46073:1234** | Your username and password. ⚠️ Use environment variables instead of typing passwords directly! |
| **@cluster46073.mmufimh.mongodb.net** | The address of your MongoDB cluster. |
| **/tattler** | The name of the specific database where the data will be imported. |
| **--collection users** | Specifies the target collection (similar to a table in SQL). |
| **--type=csv** | Tells MongoDB the file being imported is in CSV format. |
| **user-data.csv** | The CSV file you are importing. Must be located in your working directory or referenced by full path. |
| **--headerline** | Instructs `mongoimport` to use the first line of your CSV as field names for the MongoDB documents. |

---

## ⚙️ Automating with a Bash Script (`load_data.sh`)

Running multiple commands manually can be tedious — automation helps you save time and avoid mistakes. 🤖  
You can automate your import process using a **bash script**.

### Example Script

```bash
#!/bin/bash
# Script to load data into MongoDB Atlas using mongoimport

# Load user data
mongoimport mongodb+srv://Cluster46073:1234@cluster46073.mmufimh.mongodb.net/tattler --collection users --type=csv user-data.csv --headerline

# Load restaurant data
mongoimport mongodb+srv://Cluster46073:1234@cluster46073.mmufimh.mongodb.net/tattler --collection restaurants --type=csv restaurant-data.csv --headerline

echo "Data import completed."
```

---

### 🪄 How to Use the Script

1. Save the code above into a file named **`load_data.sh`**.  
2. Open your terminal and make it executable:  
   ```bash
   chmod +x load_data.sh
   ```
3. Run the script:  
   ```bash
   ./load_data.sh
   ```

With a single command, both your **user** and **restaurant** data will be imported into your MongoDB Atlas cluster — saving time and reducing errors. ✅

---

💡 **Pro Tip:** Always verify imported data using `mongosh` or MongoDB Compass to ensure documents were inserted correctly.

### Example after executing the script
#### Restaurants collection:
<img width="1869" height="1095" alt="image" src="https://github.com/user-attachments/assets/59bf1484-6252-4af9-b032-18bedfcc0fc2" />


#### Users collection:
<img width="1869" height="1092" alt="image" src="https://github.com/user-attachments/assets/40e5782f-1e6a-447c-b8e8-fbe9aebe3c02" />


