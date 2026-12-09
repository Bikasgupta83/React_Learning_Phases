# React Router

React Router is a library used to navigate between different pages or views in a React application without reloading the entire browser page.

## 1. Routing Basics

### Definition
Routing is the process of displaying a component based on the current URL.

### Important Components

| Component | Description |
|---|---|
| `BrowserRouter` | Enables browser-based routing |
| `Routes` | Groups route definitions |
| `Route` | Maps a URL path to a component |
| `Link` | Navigates between pages without a full page reload |
| `useNavigate()` | Navigates programmatically |
| `Outlet` | Renders nested child routes |

### Example: Basic Routing

```jsx
import { BrowserRouter, Routes, Route, Link } from "react-router";

function Home() {
    return <h1>Home Page</h1>;
}

function About() {
    return <h1>About Page</h1>;
}

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
```

**Explanation:**
- `/` displays the Home component.
- `/about` displays the About component.
- `Link` navigates between routes without a full page reload.

### Programmatic Navigation

`useNavigate()` is used to navigate to another route after an event or action, such as clicking a button or completing a login.

```jsx
import { useNavigate } from "react-router";

function Login() {
    const navigate = useNavigate();

    function handleLogin() {
        navigate("/dashboard");
    }

    return (
        <button onClick={handleLogin}>
            Login
        </button>
    );
}

export default Login;
```

### Nested Routes

Nested routes allow child pages to render inside a common parent layout.

Example URLs:
- `/dashboard`
- `/dashboard/profile`
- `/dashboard/settings`

```jsx
import { Link, Outlet } from "react-router";

function DashboardLayout() {
    return (
        <div>
            <h1>Dashboard</h1>

            <nav>
                <Link to="/dashboard">Home</Link>
                <Link to="/dashboard/profile">Profile</Link>
                <Link to="/dashboard/settings">Settings</Link>
            </nav>

            <Outlet />
        </div>
    );
}
```

Route configuration:

```jsx
<Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<DashboardHome />} />
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
</Route>
```

**Explanation:**
- `Outlet` specifies where the matched child component renders.
- `index` defines the default child route.
- Child paths such as `profile` are relative to the parent path.

**Interview Notes:**
- `Link` is used for navigation through links.
- `useNavigate()` is used for programmatic navigation.
- `Outlet` renders nested routes.
- `BrowserRouter` uses the browser's URL and History API.

---

## 2. Dynamic Routes

### Definition
Dynamic routes contain variable values in the URL. They are useful when displaying details of a particular product, user, or post.

Example:

```text
/products/101
/products/102
/products/103
```

Instead of creating separate routes for every product, we can create one dynamic route.

### Syntax

```jsx
<Route
    path="/products/:id"
    element={<ProductDetails />}
/>
```

Here, `:id` is a route parameter.

### useParams()

`useParams()` is a React Router hook used to access dynamic values from the current URL.

### Example

```jsx
import { useParams } from "react-router";

function ProductDetails() {
    const { id } = useParams();

    return (
        <div>
            <h1>Product Details</h1>
            <p>Product ID: {id}</p>
        </div>
    );
}

export default ProductDetails;
```

If the URL is `/products/101`, the output will be:

```text
Product Details
Product ID: 101
```

### Fetching Data Using a Route Parameter

```jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router";

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        async function fetchProduct() {
            try {
                const response = await fetch(
                    `https://dummyjson.com/products/${id}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch product");
                }

                const data = await response.json();
                setProduct(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchProduct();
    }, [id]);

    if (!product) {
        return <p>Loading...</p>;
    }

    return (
        <div>
            <h1>{product.title}</h1>
            <p>Price: ${product.price}</p>
        </div>
    );
}

export default ProductDetails;
```

**Explanation:**
- `useParams()` extracts the product ID from the URL.
- The ID is used to fetch the corresponding product.
- `[id]` makes the effect run again when the route parameter changes.

**Interview Notes:**
- Dynamic routes use parameters such as `:id` and `:slug`.
- `useParams()` returns an object containing the matched route parameters.
- Route parameter values are strings by default.
- Dynamic routes are useful for product details, user profiles, and blog posts.

---

## 3. Query Parameters

### Definition
Query parameters are key-value pairs included in a URL after the `?` symbol. They are commonly used for searching, filtering, sorting, and pagination.

Example:

```text
/products?search=phone
/products?category=electronics
/products?search=phone&category=electronics
```

In the last example:
- `search=phone` is a query parameter.
- `category=electronics` is another query parameter.
- `&` separates multiple parameters.

### useSearchParams()

`useSearchParams()` is a React Router hook used to read and update query parameters in the URL.

### Example: Reading Query Parameters

```jsx
import { useSearchParams } from "react-router";

function Products() {
    const [searchParams, setSearchParams] =
        useSearchParams();

    const search = searchParams.get("search") || "";

    return (
        <div>
            <h1>Products</h1>
            <p>Search: {search}</p>
        </div>
    );
}

export default Products;
```

For `/products?search=phone`, the value of `search` will be `"phone"`.

### Example: Search and Filter Products

```jsx
import { useSearchParams } from "react-router";

const products = [
    "iPhone",
    "Samsung Phone",
    "Laptop",
    "Headphones"
];

function Products() {
    const [searchParams, setSearchParams] =
        useSearchParams();

    const search = searchParams.get("search") || "";

    const filteredProducts = products.filter((product) =>
        product.toLowerCase().includes(search.toLowerCase())
    );

    function handleSearch(event) {
        const value = event.target.value;

        setSearchParams(
            value ? { search: value } : {}
        );
    }

    return (
        <div>
            <h1>Products</h1>

            <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search products"
            />

            {filteredProducts.map((product) => (
                <p key={product}>{product}</p>
            ))}
        </div>
    );
}

export default Products;
```

**Explanation:**
- `searchParams.get("search")` reads the search value.
- `setSearchParams()` updates the URL.
- The products are filtered based on the search value.
- Refreshing or sharing the URL preserves the search term.

**Interview Notes:**
- `useParams()` reads dynamic path parameters.
- `useSearchParams()` reads and updates query parameters.
- Query parameters are useful for search, filters, sorting, and pagination.
- Query parameters are strings and should be validated when necessary.

---

## 4. Protected Routes

### Definition
Protected routes restrict access to certain pages based on authentication or authorization conditions.

Examples:
- `/login` — public route.
- `/dashboard` — accessible only to logged-in users.
- `/admin` — accessible only to authorized administrators.

### Navigate Component

`Navigate` redirects a user to another route when a condition is met.

### Example: Creating a Protected Route

```jsx
import { Navigate, Outlet } from "react-router";

function ProtectedRoute({ isAuthenticated }) {
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
```

**Explanation:**
- If `isAuthenticated` is `false`, the user is redirected to `/login`.
- If it is `true`, the matched child route renders through `Outlet`.
- `replace` replaces the current history entry during navigation.

### Example: Configuring Protected Routes

```jsx
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router";

import ProtectedRoute from "./ProtectedRoute";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
    const isAuthenticated = false;

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                        />
                    }
                >
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
```

**Explanation:**
- The Login page is publicly accessible.
- The Dashboard is rendered only when `isAuthenticated` is true.
- In this example, authentication is simulated using a boolean. A real application should use its actual authentication state.

### Redirect After Login

`useLocation()` can store the originally requested route, allowing the application to redirect the user there after successful login.

Protected route:

```jsx
import {
    Navigate,
    Outlet,
    useLocation
} from "react-router";

function ProtectedRoute({ isAuthenticated }) {
    const location = useLocation();

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;
```

After a successful login:

```jsx
import {
    useLocation,
    useNavigate
} from "react-router";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    function handleLoginSuccess() {
        const destination =
            location.state?.from?.pathname || "/dashboard";

        navigate(destination, { replace: true });
    }

    return (
        <button onClick={handleLoginSuccess}>
            Login
        </button>
    );
}

export default Login;
```

Call `handleLoginSuccess()` only after the authentication request succeeds.

**Important Security Note:** Protected routes provide frontend navigation control, not complete security. The backend must validate authentication and permissions for every protected API request.

**Interview Notes:**
- `Navigate` redirects to another route.
- `Outlet` renders protected child routes.
- `useLocation()` provides information about the current location.
- Protected routes are useful for dashboards, user profiles, and admin pages.
- Backend authorization is necessary to protect sensitive data.

---

## React Router Quick Revision

| Topic | API | Purpose |
|---|---|---|
| Routing basics | `BrowserRouter`, `Routes`, `Route` | Match URLs to components |
| Navigation | `Link`, `useNavigate()` | Navigate between pages |
| Nested routes | `Outlet` | Render child routes inside a layout |
| Dynamic routes | `useParams()` | Read values from the URL path |
| Query parameters | `useSearchParams()` | Read and update search/filter state |
| Protected routes | `Navigate`, `Outlet` | Control frontend access based on authentication |

## Practice Projects

1. **Basic Routing:** Create Home, About, and Contact pages.
2. **Dashboard Layout:** Create nested Profile and Settings pages.
3. **Product Details:** Display products using `/products/:id`.
4. **Product Search:** Filter products using query parameters.
5. **Protected Dashboard:** Redirect unauthenticated users to Login and return them to the requested page after successful login.

These topics form the foundation of navigation in React applications and are useful when building projects such as e-commerce apps, dashboards, and MERN applications.