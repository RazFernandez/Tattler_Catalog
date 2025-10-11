# API Documentation

This document provides instructions on how to use the API endpoints for managing **Users** and **Restaurants**.

**Base URL:** All endpoint paths are relative to the base URL where the application is running.  
For local development, this is typically `http://localhost:5050`.

---

## 👤 Users API

The Users API provides endpoints for creating, reading, updating, and deleting user profiles.

### 1. Create a User

**Endpoint:** `POST /users`

Creates a new user profile. The `joinDate` is set automatically by the server.

#### Request Body (JSON)
```json
{
  "email": "alejandra@example.com",
  "username": "Alejandra V.",
  "preferences": {
    "favCuisines": ["Italian", "Seafood"],
    "maxPrice": "$$$",
    "locationBias": ["Downtown", "Near Work"]
  }
}
```

#### Success Response: `201 Created`
```json
{
  "acknowledged": true,
  "insertedId": "68e6ad711bff329a60ce5f49"
}
```
#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/e20ce594-672d-410b-9d31-d4e63385a334" />



---

### 2. Get All Users

**Endpoint:** `GET /users`

Retrieves a list of all user profiles in the database.

#### Success Response: `200 OK`
```json
[
  {
    "_id": "68e6ad711bff329a60ce5f49",
    "email": "alejandra@example.com",
    "username": "Alejandra V.",
    "joinDate": "2025-10-10T22:37:27.000Z",
    "preferences": { ... }
  },
  { ... }
]
```

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/c3aa9236-ce32-4bcc-b897-a9a5e4c42c59" />


---

### 3. Get a Single User

**Endpoint:** `GET /users/:id`

Retrieves a specific user by their unique `_id`.

#### Success Response: `200 OK`
Returns the single user object.

#### Error Response: `404 Not Found`
Returned if no user with the specified ID exists.

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/2f619d17-9dd7-4da6-b26d-fd9bc24121c5" />


---

### 4. Update a User

**Endpoint:** `PATCH /users/:id`

Updates one or more fields for a specific user.

#### Request Body (JSON)
```json
{
  "username": "Alejandra Velazquez",
  "preferences": {
    "favCuisines": ["Italian", "Seafood", "Contemporary"],
    "maxPrice": "$$$",
    "locationBias": ["Downtown"]
  }
}

```

#### Success Response: `200 OK`
Returns an object confirming that the document was found and modified.

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/d78568a5-242c-4e4e-83e3-acb49f7ddefa" />


---

### 5. Delete a User

**Endpoint:** `DELETE /users/:id`

Deletes a user profile from the database.

#### Success Response: `200 OK`
Returns an object confirming the deletion.

#### Error Response: `404 Not Found`
Returned if the user to be deleted does not exist.

#### Postman Test
<img width="1915" height="1079" alt="image" src="https://github.com/user-attachments/assets/ec2cb8dc-d0c7-43fd-96e1-7c845b41d810" />


---

## 🍔 Restaurants API

The Restaurants API manages restaurant listings.

### 1. Create a Restaurant

**Endpoint:** `POST /restaurants`

Adds a new restaurant to the database. Fields like `lastUpdated`, `averageRating`, and `ratingsCount` are initialized automatically.

#### Request Body (JSON)
```json
{
  "name": "Loncheria los gatitos",
  "description": "Tradditional Mexican Cousine for breakfast",
  "cuisineType": "Mexican",
  "location": {
    "type": "Point",
    "coordinates": [-99.1332, 19.4326]
  },
  "address": "Calle Falsa 123, Col. Centro, CDMX"
}
```

#### Success Response: `201 Created`
Returns an object with the `insertedId` of the new restaurant.

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/3f54c573-10c3-4047-835d-1900df9f58ce" />


---

### 2. Get All Restaurants

**Endpoint:** `GET /restaurants`

Retrieves a list of all restaurants.

#### Success Response: `200 OK`
Returns an array of restaurant objects.

#### Postman Test
<img width="1919" height="1077" alt="image" src="https://github.com/user-attachments/assets/ab83b8a7-6bcc-4502-82ec-1407cb92de3c" />


---

### 3. Get a Single Restaurant

**Endpoint:** `GET /restaurants/:id`

Retrieves a specific restaurant by its unique `_id`.

#### Success Response: `200 OK`
Returns the single restaurant object.

#### Error Response: `404 Not Found`
Returned if no restaurant with the specified ID exists.

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/d3bf8d42-762b-4024-8142-69be3c199dd6" />


---

### 4. Update a Restaurant

**Endpoint:** `PATCH /restaurants/:id`

Updates the details for a specific restaurant. The `lastUpdated` field is automatically set to the current time.

#### Request Body (JSON)
```json
{
  "description": "The best authentic Oaxacan cuisine in the city.",
  "address": "Avenida Siempre Viva 742, CDMX"
}
```

#### Success Response: `200 OK`
Returns an object confirming the update operation.

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/01fa596d-e065-4ebd-ba3e-9e7168009a7d" />

---

### 5. Delete a Restaurant

**Endpoint:** `DELETE /restaurants/:id`

Removes a restaurant from the database.

#### Success Response: `200 OK`
Returns an object confirming `deletedCount` is 1.

#### Error Response: `404 Not Found`
Returned if the restaurant ID does not exist.

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/20c556c6-21da-4eac-a13b-01e919f0dbb0" />

