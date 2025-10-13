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

The Restaurants API manages restaurant listings with full CRUD operations and advanced filtering capabilities.

### 1. Create a Restaurant

**Endpoint:** `POST /restaurants`

Adds a new restaurant to the database. Fields like `lastUpdated`, `averageRating`, and `ratingsCount` are initialized automatically.

#### Request Body (JSON)
```json
{
  "name": "Loncheria los gatitos",
  "description": "Traditional Mexican Cuisine for breakfast",
  "cuisineType": "Mexican",
  "price": "$",
  "location": {
    "type": "Point",
    "coordinates": [-99.1332, 19.4326]
  },
  "address": "Calle Falsa 123, Col. Centro, CDMX"
}
```

#### Validation Rules
- `price` must be one of: `$`, `$$`, or `$$$`
- All fields are required

#### Success Response: `201 Created`
```json
{
  "acknowledged": true,
  "insertedId": "68e6ad711bff329a60ce5f4a"
}
```

#### Error Response: `400 Bad Request`
```json
"Invalid price value. Use '$', '$$' or '$$$'."
```

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/3f54c573-10c3-4047-835d-1900df9f58ce" />

---

### 2. Get All Restaurants

**Endpoint:** `GET /restaurants`

Retrieves a list of all restaurants in the database.

#### Success Response: `200 OK`
```json
[
  {
    "_id": "68e6ad711bff329a60ce5f4a",
    "name": "Loncheria los gatitos",
    "description": "Traditional Mexican Cuisine for breakfast",
    "cuisineType": "Mexican",
    "price": "$",
    "location": {
      "type": "Point",
      "coordinates": [-99.1332, 19.4326]
    },
    "address": "Calle Falsa 123, Col. Centro, CDMX",
    "isUpToDate": true,
    "lastUpdated": "2025-10-10T22:37:27.000Z",
    "averageRating": 0,
    "ratingsCount": 0,
    "comments": []
  },
  { ... }
]
```

#### Postman Test
<img width="1919" height="1077" alt="image" src="https://github.com/user-attachments/assets/ab83b8a7-6bcc-4502-82ec-1407cb92de3c" />

---

### 3. Get a Single Restaurant

**Endpoint:** `GET /restaurants/:id`

Retrieves a specific restaurant by its unique `_id`.

#### Parameters
- `id` (path parameter): MongoDB ObjectId of the restaurant

#### Success Response: `200 OK`
Returns the single restaurant object.

#### Error Response: `404 Not Found`
```json
"Restaurant not found"
```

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

#### Validation Rules
- If updating `price`, it must be `$`, `$$`, or `$$$`
- Only included fields will be updated

#### Success Response: `200 OK`
```json
{
  "acknowledged": true,
  "modifiedCount": 1,
  "matchedCount": 1
}
```

#### Error Responses
- `400 Bad Request`: Invalid price value
- `404 Not Found`: Restaurant not found

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/01fa596d-e065-4ebd-ba3e-9e7168009a7d" />

---

### 5. Delete a Restaurant

**Endpoint:** `DELETE /restaurants/:id`

Removes a restaurant from the database.

#### Parameters
- `id` (path parameter): MongoDB ObjectId of the restaurant to delete

#### Success Response: `200 OK`
```json
{
  "acknowledged": true,
  "deletedCount": 1
}
```

#### Error Response: `404 Not Found`
```json
"Restaurant not found"
```

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/20c556c6-21da-4eac-a13b-01e919f0dbb0" />

---

### 6. Filter by Cuisine Type

**Endpoint:** `GET /restaurants/cuisine/:type`

Retrieves all restaurants that serve a specific cuisine type.

#### Parameters
- `type` (path parameter): The cuisine type to filter by (e.g., "Mexican", "Italian", "Seafood")

#### Example Request
```
GET /restaurants/cuisine/Mexican
```

#### Success Response: `200 OK`
Returns an array of restaurants matching the specified cuisine type.

```json
[
  {
    "_id": "68e6ad711bff329a60ce5f4a",
    "name": "Loncheria los gatitos",
    "cuisineType": "Mexican",
    "price": "$",
    ...
  },
  { ... }
]
```

#### Error Response: `500 Internal Server Error`
```json
"Error fetching Mexican restaurants"
```

#### Postman Test
<img width="1919" height="1015" alt="image" src="https://github.com/user-attachments/assets/93f2b830-bc2a-4317-b4c0-680a6b855e4b" />

---

### 7. Filter by Price Level

**Endpoint:** `GET /restaurants/price/:level`

Retrieves all restaurants within a specific price range.

#### Parameters
- `level` (path parameter): The price level to filter by
  - Valid values: `$` (budget), `$$` (moderate), `$$$` (expensive)

#### Example Request
```
GET /restaurants/price/$$
```

#### Success Response: `200 OK`
Returns an array of restaurants at the specified price level.

```json
[
  {
    "_id": "68e6ad711bff329a60ce5f4b",
    "name": "Restaurante Elegante",
    "price": "$$",
    "cuisineType": "Italian",
    ...
  },
  { ... }
]
```

#### Error Response: `400 Bad Request`
```json
"Invalid price level. Use '$', '$$', or '$$$'."
```

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/aa817d9a-b4b8-4040-8ba5-d6fa68179ed0" />

---

### 8. Search by Restaurant Name

**Endpoint:** `GET /restaurants/query/:searchTerm`

Performs a case-insensitive search for restaurants whose names start with the specified search term.

#### Parameters
- `searchTerm` (path parameter): The text to search for in restaurant names

#### Search Behavior
- Case-insensitive search using regex
- Matches restaurant names that **start with** the search term
- Partial matches are supported

#### Example Request
```
GET /restaurants/query/lonch
```

#### Success Response: `200 OK`
Returns an array of restaurants matching the search criteria.

```json
[
  {
    "_id": "68e6ad711bff329a60ce5f4a",
    "name": "Loncheria los gatitos",
    "description": "Traditional Mexican Cuisine for breakfast",
    "cuisineType": "Mexican",
    ...
  },
  {
    "_id": "68e6ad711bff329a60ce5f4c",
    "name": "Loncheria El Paisa",
    "description": "Quick and delicious Mexican food",
    ...
  }
]
```

#### Notes
- Returns an empty array `[]` if no restaurants match
- The search is optimized to match names from the beginning
- Special characters in the search term are treated literally

#### Postman Test
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/3c7fc72d-91b1-4900-b15a-658c4558e12b" />

---

### 9. Filter by Minimum Rating

**Endpoint:** `GET /restaurants/rating/:minRating`

Retrieves all restaurants with an average rating greater than or equal to the specified minimum.

#### Parameters
- `minRating` (path parameter): Minimum average rating (numeric value)

#### Example Request
```
GET /restaurants/rating/4.0
```

#### Success Response: `200 OK`
Returns an array of restaurants meeting the rating criteria.

```json
[
  {
    "_id": "68e6ad711bff329a60ce5f4d",
    "name": "Top Rated Restaurant",
    "averageRating": 4.5,
    "ratingsCount": 120,
    ...
  },
  { ... }
]
```

#### Error Response: `400 Bad Request`
```json
"Invalid rating format. Please provide a number."
```

---

## 📝 Notes

### Price Level Reference
- `$` - Budget-friendly (typically under $10 per person)
- `$$` - Moderate pricing (typically $10-30 per person)
- `$$$` - Higher-end dining (typically $30+ per person)

### Location Format
The `location` field uses GeoJSON format:
```json
{
  "type": "Point",
  "coordinates": [longitude, latitude]
}
```
**Important:** Coordinates are in `[longitude, latitude]` order (not latitude, longitude).

### Automatic Fields
When creating or updating restaurants, the following fields are managed automatically:
- `lastUpdated`: Set to current timestamp on create/update
- `isUpToDate`: Set to `true` on create/update
- `averageRating`: Initialized to `0` on creation
- `ratingsCount`: Initialized to `0` on creation
- `comments`: Initialized to empty array `[]` on creation

---

## 🔍 Advanced Query Examples

### Combining Filters
While the current API doesn't support combined query parameters, you can chain requests or filter results client-side:

1. Get all Mexican restaurants: `GET /restaurants/cuisine/Mexican`
2. Filter by price on the client side from the results

### Future Enhancements
Planned features for upcoming versions:
- Combined filter queries (cuisine + price + rating)
- Pagination support
- Sorting options
- Geographic proximity search using location coordinates
- Full-text search across multiple fields

---

## ⚠️ Error Handling

All endpoints follow consistent error response patterns:

| Status Code | Meaning | Common Causes |
|------------|---------|---------------|
| `200 OK` | Success | Request completed successfully |
| `201 Created` | Created | Resource created successfully |
| `400 Bad Request` | Invalid Input | Invalid price format, missing required fields |
| `404 Not Found` | Not Found | Restaurant/User ID doesn't exist |
| `500 Internal Server Error` | Server Error | Database connection issues, unexpected errors |

---

## 🚀 Getting Started

1. Ensure your server is running on `http://localhost:5050`
2. Use a REST client like Postman or curl to test endpoints
3. All request bodies should use `Content-Type: application/json`
4. MongoDB ObjectIds must be valid 24-character hex strings

For more information, see the [User Manual](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/User_Manual.md) and [Database Schema](https://github.com/RazFernandez/Tattler_Catalog/blob/main/docs/database_model.md).
