# API Integration in React

## 1. REST API Concepts

### What is an API?
An API (Application Programming Interface) allows two applications to communicate with each other.

In React, APIs are used to send requests to a backend and receive data from it.

### What is a REST API?
REST (Representational State Transfer) is an architectural style for building APIs that communicate using HTTP methods.

### HTTP Methods

| Method | Purpose | Example |
|---|---|---|
| GET | Retrieve data | Fetch all products |
| POST | Create new data | Add a product |
| PUT | Replace existing data | Replace a product |
| PATCH | Update specific fields | Update product price |
| DELETE | Delete data | Remove a product |

### Example API Endpoints

```text
GET     /api/products
GET     /api/products/10
POST    /api/products
PUT     /api/products/10
PATCH   /api/products/10
DELETE  /api/products/10
```

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 204 | No Content - Successful request without a response body |
| 400 | Bad Request - Invalid request |
| 401 | Unauthorized - Authentication required or invalid |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

### Example: GET Request

```js
fetch("http://localhost:5000/api/products")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Request failed");
    }

    return response.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

### Interview Notes
- REST APIs commonly use HTTP methods to perform operations on resources.
- GET retrieves data, POST creates data, PUT replaces a resource, PATCH partially updates it, and DELETE removes it.
- Status codes describe the result of an HTTP request.
- Authentication and authorization are different concepts.

---

## 2. Fetch API

### What is Fetch API?
The Fetch API is a built-in JavaScript feature used to make HTTP requests to a server.

It returns a Promise and can be used with `async/await`.

### Syntax

```js
const response = await fetch(url);
const data = await response.json();
```

### Example: Fetch Data in React

```jsx
import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>{product.title}</p>
      ))}
    </div>
  );
}

export default Products;
```

### Important Points
- `fetch()` sends an HTTP request.
- `response.json()` converts the response body into JavaScript data.
- `response.ok` checks whether the HTTP status is successful.
- `useEffect()` is commonly used to fetch data when a component mounts.
- Loading and error states improve the user experience.
- Fetch does not automatically reject a Promise for HTTP errors such as 404 or 500.

### Interview Notes
- Fetch is built into modern browsers.
- It returns a Promise.
- Check `response.ok` to handle HTTP errors.
- Use `AbortController` when you need to cancel a request.

---

## 3. Axios

### What is Axios?
Axios is a third-party JavaScript library used to make HTTP requests to APIs.

### Installation

```bash
npm install axios
```

### Example: GET Request

```jsx
import axios from "axios";
import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products"
        );

        setProducts(response.data.products);
      } catch (error) {
        console.error("Error:", error.message);
      }
    }

    fetchProducts();
  }, []);

  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>{product.title}</p>
      ))}
    </div>
  );
}

export default Products;
```

### Axios Request Methods

```js
axios.get("/products");

axios.post("/products", {
  name: "Laptop",
  price: 50000,
});

axios.put("/products/10", {
  name: "Gaming Laptop",
  price: 70000,
});

axios.patch("/products/10", {
  price: 65000,
});

axios.delete("/products/10");
```

### Request Configuration

```js
const response = await axios({
  method: "POST",
  url: "http://localhost:5000/api/products",
  headers: {
    "Content-Type": "application/json",
  },
  data: {
    name: "Keyboard",
    price: 1500,
  },
  timeout: 5000,
});
```

### What are Interceptors?
Interceptors allow you to execute logic before a request is sent or after a response is received.

They are useful for:
- Adding authentication tokens.
- Handling common API errors.
- Logging requests and responses.
- Applying common request configurations.

### Example: Axios Instance

```js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
});

export default api;
```

Usage:

```js
const response = await api.get("/products");
console.log(response.data);
```

### Fetch vs Axios

| Feature | Fetch | Axios |
|---|---|---|
| Installation | Built-in | Requires installation |
| JSON parsing | `response.json()` | `response.data` |
| HTTP errors | Check `response.ok` | Rejects non-2xx responses by default |
| Interceptors | Not built in | Supported |
| Timeout | Supports `AbortSignal` | Supports timeout configuration |

### Interview Notes
- Axios simplifies HTTP request handling.
- Axios automatically transforms JSON responses.
- Interceptors help centralize authentication and error handling.
- Axios instances allow reusable base URLs and configurations.

---

## 4. Authentication Basics

### What is Authentication?
Authentication verifies the identity of a user.

Authorization determines what an authenticated user is allowed to access.

### Authentication Flow

1. The user enters their login credentials.
2. React sends the credentials to the backend.
3. The backend verifies the credentials.
4. The backend establishes a session or issues a token.
5. React uses the authenticated state when accessing protected resources.
6. The backend validates authentication and permissions for protected requests.

### Login API Example

```js
async function login(email, password) {
  const response = await fetch(
    "http://localhost:5000/api/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    }
  );

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
}
```

### What is a Token?
A token is a credential used to authenticate requests. JWT (JSON Web Token) is a commonly used token format.

Example of sending a Bearer token:

```js
fetch("http://localhost:5000/api/profile", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

The backend must validate the token before returning protected data.

### What is Session-Based Authentication?
In session-based authentication, the server maintains session information and typically identifies the session using a cookie stored by the browser.

### Login and Logout

- **Login:** Verify credentials and establish an authenticated session or token.
- **Logout:** Invalidate the session or clear authentication state as appropriate.
- **Protected Route:** A frontend route restricted to authenticated users.
- **Protected API:** A backend endpoint that verifies authentication and permissions.

### Important Security Notes
- Never store plain-text passwords.
- Validate credentials on the backend.
- Protect backend routes with authentication middleware.
- Do not rely only on React route protection for security.
- Use secure cookie settings and CSRF protection where applicable.
- Be careful when storing tokens in `localStorage`, because JavaScript can access them.

### Interview Notes
- Authentication means verifying identity.
- Authorization means checking permissions.
- JWT is a token format.
- Sessions maintain authentication state on the server.
- The backend must enforce access control.

---

## 5. CRUD Application

### What is CRUD?
CRUD stands for Create, Read, Update, and Delete. These are the four fundamental operations performed on application data.

| Operation | HTTP Method | Purpose |
|---|---|---|
| Create | POST | Add a new record |
| Read | GET | Retrieve records |
| Update | PUT/PATCH | Modify a record |
| Delete | DELETE | Remove a record |

### Example: Product API Service

Create a file named `src/api/productApi.js`.

```js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// READ
export async function getProducts() {
  const response = await api.get("/products");
  return response.data;
}

// CREATE
export async function createProduct(product) {
  const response = await api.post("/products", product);
  return response.data;
}

// UPDATE
export async function updateProduct(id, product) {
  const response = await api.patch(
    `/products/${id}`,
    product
  );

  return response.data;
}

// DELETE
export async function deleteProduct(id) {
  const response = await api.delete(`/products/${id}`);
  return response.data;
}
```

### Using the API Service

```jsx
import { useEffect, useState } from "react";
import {
  getProducts,
  deleteProduct,
} from "./api/productApi";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadProducts();
  }, []);

  async function handleDelete(id) {
    try {
      await deleteProduct(id);

      setProducts((current) =>
        current.filter((product) => product._id !== id)
      );
    } catch (error) {
      console.error("Delete failed:", error);
    }
  }

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key={product._id}>
          <span>{product.name}</span>
          <button onClick={() => handleDelete(product._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;
```

This example assumes the backend returns an array of products with `_id` and `name` fields. Adjust the code to match your API response.

### CRUD Application Features
- Display all records.
- Add new records using a form.
- Edit existing records.
- Delete records.
- Show loading indicators.
- Handle API errors.
- Validate user input.
- Refresh React state after successful operations.

### Interview Notes
- CRUD is the foundation of data-driven applications.
- API service files separate network logic from UI components.
- React state should be updated after successful API operations.
- Backend validation is necessary even when frontend validation exists.

---

## 6. Environment Variables in Vite

### What are Environment Variables?
Environment variables store configuration values outside application source code.

They are useful for configuring API URLs across development and production environments.

### Creating a `.env` File

Place `.env` in the root of your Vite project.

```env
VITE_API_URL=http://localhost:5000/api
```

### Accessing Environment Variables

Vite exposes client-side variables prefixed with `VITE_` through `import.meta.env`.

```js
const API_URL = import.meta.env.VITE_API_URL;

console.log(API_URL);
```

### Using Environment Variables with Axios

```js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;
```

Now you can request products using:

```js
api.get("/products");
```

The complete URL becomes:

```text
http://localhost:5000/api/products
```

### Environment Files

```text
.env
.env.development
.env.production
.env.example
```

These files can provide configuration for different environments. Vite loads environment files according to its mode and precedence rules.

### Important Rules
- Client-side environment variables must use the `VITE_` prefix to be exposed by default.
- Restart the Vite development server after changing environment files.
- Add sensitive local `.env` files to `.gitignore`.
- Use `.env.example` to document required variables without exposing secrets.
- Never place database passwords, private API keys, or MongoDB connection strings in frontend variables.
- Anything exposed to the frontend can be inspected by users.

### Example Backend Environment Variables

Keep backend secrets in the backend environment:

```env
PORT=5000
MONGODB_URI=your_private_mongodb_connection_string
```

Do not expose these values through the React application.

### Interview Notes
- `import.meta.env` accesses Vite environment variables.
- Vite uses the `VITE_` prefix for client-exposed variables by default.
- Environment variables help configure different deployment environments.
- Frontend environment variables are not secret.

---

## 7. Practice Project: Product Management Application

### Project Description
Build a Product Management Application using React, Axios, Express.js, and MongoDB.

### Features
- Fetch and display products.
- Add new products.
- Edit existing products.
- Delete products.
- Show loading and error messages.
- Configure API URLs through environment variables.
- Implement login and protected API endpoints.

### Suggested Folder Structure

```text
src/
├── api/
│   └── productApi.js
├── components/
│   ├── ProductList.jsx
│   ├── ProductForm.jsx
│   └── ProductCard.jsx
├── pages/
│   ├── Products.jsx
│   └── Login.jsx
├── App.jsx
└── main.jsx

.env
package.json
```

### Learning Outcomes
After completing these topics, you should understand:

- How REST APIs work.
- How to connect React to backend endpoints.
- How to use Fetch and Axios.
- How to handle loading states and errors.
- How authentication and protected APIs work.
- How to implement CRUD operations.
- How to configure environment variables in Vite.
- How React communicates with an Express.js and MongoDB backend.
