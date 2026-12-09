# React Fundamentals — Complete Notes

## Table of Contents

1. [What is React?](#1-what-is-react)
2. [Vite Setup](#2-vite-setup)
3. [JSX](#3-jsx)
4. [Components](#4-components)
5. [Props](#5-props)
6. [Conditional Rendering](#6-conditional-rendering)
7. [Lists and Keys](#7-lists-and-keys)
8. [Events](#8-events)
9. [Reusable Components](#9-reusable-components)
10. [Interview Questions](#10-interview-questions)

---

## 1. What is React?

### Definition

React is an open-source JavaScript library used to build user interfaces (UI), especially interactive web applications. It was developed by Facebook, now known as Meta.

React allows developers to divide an application into small, reusable pieces called components.

### Key Features

- **Component-Based Architecture:** Builds applications using independent, reusable components.
- **Declarative UI:** Describes what the UI should look like based on the current data.
- **Virtual DOM:** React uses an internal representation of the UI to determine necessary updates to the real DOM.
- **One-Way Data Flow:** Data generally flows from parent components to child components through props.
- **Reusability:** The same component can be used in multiple places with different data.

### Example

```jsx
function App() {
    return (
        <div>
            <h1>Hello, React!</h1>
            <p>Welcome to React Fundamentals.</p>
        </div>
    );
}

export default App;
```

### Declarative vs. Imperative UI

**Imperative approach:** We manually describe the steps required to change the DOM.

```javascript
const heading = document.querySelector("h1");
heading.textContent = "Hello React";
```

**Declarative approach:** We describe the UI we want React to render.

```jsx
function App() {
    const message = "Hello React";

    return <h1>{message}</h1>;
}
```

React manages the required DOM updates when the rendered output changes.

### What is an SPA?

SPA stands for **Single Page Application**. It is a web application that loads an initial HTML document and updates its content dynamically without requiring a full page reload for typical client-side navigation.

Examples of SPA-style applications include dashboards, social media interfaces, and email applications.

React is commonly used to build SPAs, often with a routing library such as React Router.

### React Architecture

A React application is commonly organized into a component tree.

```text
App
├── Navbar
├── Sidebar
├── ProductList
│   ├── ProductCard
│   ├── ProductCard
│   └── ProductCard
└── Footer
```

Each component manages a particular part of the UI, making the application easier to maintain.

---

## 2. Vite Setup

### Definition

Vite is a frontend development tool that provides a development server and a production build process. It is commonly used to create React applications.

### Create a React Project

Run the following commands in your terminal:

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```

Open the local URL displayed in the terminal to view your application.

### Common Project Structure

```text
my-react-app/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Important Files

**`index.html`**

Contains the HTML page and the root element where React mounts the application.

```html
<div id="root"></div>
```

**`src/main.jsx`**

Connects the React application to the root HTML element.

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
```

**`src/App.jsx`**

Contains the main application component.

```jsx
function App() {
    return <h1>My React Application</h1>;
}

export default App;
```

**`package.json`**

Contains project metadata, dependencies, and npm scripts.

### Important npm Commands

| Command | Purpose |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |

### Interview Note

Vite provides a fast development experience and an optimized production build. It is a development/build tool, not a React library.

---

## 3. JSX

### Definition

JSX stands for **JavaScript XML**. It is a syntax extension that allows developers to write HTML-like markup inside JavaScript.

JSX is transformed into JavaScript by the build tool so React can use it to render UI elements.

### Basic Syntax

```jsx
const element = <h1>Hello React</h1>;
```

A component can return JSX:

```jsx
function App() {
    return <h1>Welcome to React</h1>;
}
```

### JSX Expressions

JavaScript expressions can be embedded inside JSX using curly braces `{}`.

```jsx
function App() {
    const name = "Bikas";
    const age = 24;

    return (
        <div>
            <h1>Hello, {name}</h1>
            <p>Age: {age}</p>
            <p>Next year: {age + 1}</p>
        </div>
    );
}
```

Expressions such as variables, calculations, and function calls can be used inside curly braces.

### JSX Attributes

JSX uses attributes to configure elements.

```jsx
function App() {
    const imageUrl = "https://example.com/image.jpg";

    return (
        <img
            src={imageUrl}
            alt="Example"
            className="product-image"
        />
    );
}
```

Common HTML-to-JSX differences:

| HTML | JSX |
|---|---|
| `class` | `className` |
| `for` | `htmlFor` |
| `onclick` | `onClick` |
| `tabindex` | `tabIndex` |

JavaScript expressions can be passed as attribute values using curly braces.

```jsx
const imageWidth = 200;

<img
    src="/product.jpg"
    alt="Product"
    width={imageWidth}
/>
```

### JSX Rules

1. A component must return one root element. A Fragment can be used when an additional DOM element is unnecessary.
2. Use `className` instead of `class`.
3. Close all elements, including self-closing elements such as `<img />`.
4. Use camelCase for most JSX event and DOM property names, such as `onClick`.
5. Use `{}` to embed JavaScript expressions.
6. Use `style` with a JavaScript object.

Example of inline styling:

```jsx
function App() {
    return (
        <h1 style={{ color: "blue", fontSize: "30px" }}>
            Hello React
        </h1>
    );
}
```

### JSX Fragments

Fragments group multiple JSX elements without introducing an extra DOM element.

```jsx
function App() {
    return (
        <>
            <h1>Welcome</h1>
            <p>Learning React</p>
        </>
    );
}
```

The shorthand `<>...</>` is equivalent to using `React.Fragment`.

### Interview Note

JSX is not HTML. It is a JavaScript syntax extension that allows developers to describe UI using familiar HTML-like markup.

---

## 4. Components

### Definition

A component is an independent, reusable part of a user interface. In modern React, components are commonly defined as JavaScript functions that return JSX.

### Functional Component

```jsx
function Welcome() {
    return <h1>Hello, React!</h1>;
}

export default Welcome;
```

### Using a Component

```jsx
import Welcome from "./Welcome.jsx";

function App() {
    return (
        <div>
            <Welcome />
        </div>
    );
}

export default App;
```

### Component Naming Rules

- Component names must begin with an uppercase letter.
- Components should return valid React-renderable content.
- Components can be imported and exported between files.
- Components should normally be declared at the module level, outside other components.

Correct:

```jsx
function ProductCard() {
    return <h2>Product</h2>;
}
```

Incorrect component usage:

```jsx
<productCard />
```

Lowercase JSX names are generally treated as HTML or custom element names rather than references to React components.

### Component Composition

Composition means building a larger UI by combining smaller components.

```jsx
function Navbar() {
    return <nav>My Store</nav>;
}

function Footer() {
    return <footer>Copyright 2026</footer>;
}

function App() {
    return (
        <>
            <Navbar />
            <main>
                <h1>Home Page</h1>
            </main>
            <Footer />
        </>
    );
}
```

### Interview Note

Components improve code organization, reusability, readability, and maintainability.

---

## 5. Props

### Definition

Props, short for properties, are used to pass data from a parent component to a child component.

Props are read-only from the receiving component's perspective. A child should not directly modify its props.

### Passing Props

```jsx
function App() {
    return (
        <User name="Bikas" age={24} />
    );
}
```

Here, `App` passes the `name` and `age` props to `User`.

### Receiving Props

```jsx
function User(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>Age: {props.age}</p>
        </div>
    );
}
```

### Destructuring Props

Destructuring provides a shorter way to access props.

```jsx
function User({ name, age }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Age: {age}</p>
        </div>
    );
}
```

### Passing Different Data Types

**String:**

```jsx
<User name="Bikas" />
```

**Number:**

```jsx
<User age={24} />
```

**Boolean:**

```jsx
<User isActive={true} />
```

**Array:**

```jsx
<User skills={["HTML", "CSS", "JavaScript"]} />
```

**Object:**

```jsx
<User user={{ name: "Bikas", age: 24 }} />
```

### The `children` Prop

The `children` prop represents the content placed between a component's opening and closing tags.

```jsx
function Card({ children }) {
    return (
        <div className="card">
            {children}
        </div>
    );
}
```

Usage:

```jsx
function App() {
    return (
        <Card>
            <h2>Product Card</h2>
            <p>Price: ₹500</p>
        </Card>
    );
}
```

The content inside `<Card>...</Card>` is passed to the component through `children`.

### Props vs. State

| Props | State |
|---|---|
| Passed into a component | Managed by a component or another state owner |
| Read-only to the receiving component | Updated using the appropriate state mechanism |
| Used to configure components | Used to represent data that can change over time |
| Supports parent-to-child data flow | Can trigger re-rendering when updated |

### Interview Note

Props enable communication between components and make components reusable with different data.

---

## 6. Conditional Rendering

### Definition

Conditional rendering means displaying different UI elements depending on a condition.

React supports ordinary JavaScript conditional logic, including `if`, the ternary operator, and logical `&&`.

### Using `if`

```jsx
function App() {
    const isLoggedIn = true;

    if (isLoggedIn) {
        return <h1>Welcome Back!</h1>;
    }

    return <h1>Please Log In</h1>;
}
```

### Using the Ternary Operator

Syntax:

```javascript
condition ? expressionIfTrue : expressionIfFalse
```

Example:

```jsx
function App() {
    const isLoggedIn = false;

    return (
        <h1>
            {isLoggedIn ? "Welcome Back!" : "Please Log In"}
        </h1>
    );
}
```

### Using Logical AND (`&&`)

Use `&&` when an element should appear only when a condition is true.

```jsx
function App() {
    const isAdmin = true;

    return (
        <div>
            <h1>Dashboard</h1>
            {isAdmin && <button>Delete User</button>}
        </div>
    );
}
```

**Important:** If the condition can be the number `0`, avoid directly rendering `count && <Component />`, because React may display `0`. Use `count > 0 && <Component />` instead.

### Using Early Returns

Early returns are useful when a component must handle a condition before rendering its main content.

```jsx
function Profile({ user }) {
    if (!user) {
        return <p>User not found.</p>;
    }

    return <h2>Welcome, {user.name}</h2>;
}
```

### Interview Note

- Use `if` for more complex conditional logic.
- Use a ternary for choosing between two UI alternatives.
- Use `&&` to render an element when a condition is true.
- Use early returns to handle loading, missing data, or other special cases.

---

## 7. Lists and Keys

### Definition

Lists allow React to display multiple UI elements from an array of data.

The JavaScript `map()` method is commonly used to transform array items into React elements.

### Rendering a List

```jsx
function App() {
    const fruits = ["Apple", "Banana", "Mango"];

    return (
        <ul>
            {fruits.map((fruit) => (
                <li key={fruit}>{fruit}</li>
            ))}
        </ul>
    );
}
```

### Rendering an Array of Objects

```jsx
function App() {
    const products = [
        { id: 1, title: "Laptop", price: 50000 },
        { id: 2, title: "Mobile", price: 20000 },
        { id: 3, title: "Keyboard", price: 1500 }
    ];

    return (
        <div>
            {products.map((product) => (
                <div key={product.id}>
                    <h2>{product.title}</h2>
                    <p>Price: ₹{product.price}</p>
                </div>
            ))}
        </div>
    );
}
```

### What is a Key?

A `key` is a special prop that helps React identify list items across renders.

Keys help React determine which items were added, removed, or reordered.

### Key Best Practices

1. Use a stable, unique ID from the data when available.
2. Keys should be unique among siblings.
3. Avoid generating random keys during rendering.
4. Avoid array indexes when items can be reordered, inserted, or deleted.
5. Keys are special to React and are not automatically available as normal props inside the child component.

### Interview Note

The `map()` method transforms data into UI elements. The `key` prop helps React track the identity of those elements efficiently.

---

## 8. Events

### Definition

Events allow a React application to respond to user interactions such as clicking buttons, typing into inputs, submitting forms, and pressing keyboard keys.

React event handlers are generally written using camelCase event props.

### Common React Events

| Event | Purpose |
|---|---|
| `onClick` | Handles clicks |
| `onChange` | Handles changes to input values |
| `onSubmit` | Handles form submission |
| `onMouseEnter` | Handles the pointer entering an element |
| `onKeyDown` | Handles key presses |

### The `onClick` Event

```jsx
function App() {
    function handleClick() {
        console.log("Button clicked!");
    }

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}
```

Pass the function reference:

```jsx
onClick={handleClick}
```

Do not call it directly during rendering:

```jsx
onClick={handleClick()}
```

The second version invokes the function immediately while rendering instead of waiting for the click.

### The `onChange` Event

```jsx
function App() {
    function handleChange(event) {
        console.log(event.target.value);
    }

    return (
        <input
            type="text"
            placeholder="Enter your name"
            onChange={handleChange}
        />
    );
}
```

### The Event Object

React passes an event object to event handlers.

Important properties include:

- `event.target`: The element that triggered the event.
- `event.target.value`: The current value of an input element.
- `event.preventDefault()`: Prevents the browser's default action when applicable.
- `event.stopPropagation()`: Stops the event from propagating further through the event path.

Example:

```jsx
function App() {
    function handleSubmit(event) {
        event.preventDefault();
        console.log("Form submitted");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter name" />
            <button type="submit">Submit</button>
        </form>
    );
}
```

### Passing Arguments to Event Handlers

```jsx
function App() {
    function handleDelete(id) {
        console.log("Deleting product:", id);
    }

    return (
        <button onClick={() => handleDelete(101)}>
            Delete Product
        </button>
    );
}
```

The arrow function ensures that `handleDelete(101)` runs when the button is clicked.

### Interview Note

React event handlers use camelCase names, and functions are passed as event handler references. The event object provides information about the interaction.

---

## 9. Reusable Components

### Definition

A reusable component is a component designed to be used in multiple places with different data or content.

Reusable components reduce code duplication and improve consistency.

### Example: Product Card

```jsx
function ProductCard({ title, price }) {
    return (
        <div className="product-card">
            <h2>{title}</h2>
            <p>Price: ₹{price}</p>
            <button>View Product</button>
        </div>
    );
}

export default ProductCard;
```

### Reusing the Component

```jsx
import ProductCard from "./ProductCard.jsx";

function App() {
    return (
        <div>
            <ProductCard title="Laptop" price={50000} />
            <ProductCard title="Mobile" price={20000} />
            <ProductCard title="Keyboard" price={1500} />
        </div>
    );
}

export default App;
```

The same component renders different products because each instance receives different props.

### Component Composition

Component composition means combining smaller components to build larger interfaces.

```jsx
function Navbar() {
    return <nav>My Store</nav>;
}

function ProductList() {
    return (
        <div>
            <ProductCard title="Laptop" price={50000} />
            <ProductCard title="Mobile" price={20000} />
        </div>
    );
}

function Footer() {
    return <footer>Thank you for visiting!</footer>;
}

function App() {
    return (
        <>
            <Navbar />
            <ProductList />
            <Footer />
        </>
    );
}
```

### Benefits of Reusable Components

- Reduces repeated code.
- Improves maintainability.
- Keeps UI design consistent.
- Makes testing and debugging easier.
- Makes it easier to divide an application into smaller parts.

### Interview Note

Reusable components combine JSX with props and composition to create maintainable interfaces without duplicating the same markup.

---

## 10. Interview Questions

### 1. What is React?

React is a JavaScript library used to build interactive user interfaces using reusable components.

### 2. What is JSX?

JSX is a JavaScript syntax extension that allows developers to write HTML-like markup inside JavaScript.

### 3. What is a component?

A component is a reusable part of the UI, commonly implemented as a JavaScript function that returns JSX.

### 4. What are props?

Props are read-only inputs passed from a parent component to a child component.

### 5. What is the difference between props and state?

Props are received from outside a component, while state is data managed by a component or another state owner that can change over time.

### 6. What is conditional rendering?

Conditional rendering displays UI based on a condition using JavaScript techniques such as `if`, ternary expressions, and logical `&&`.

### 7. Why are keys required in React lists?

Keys help React identify items between renders, especially when items are inserted, removed, or reordered.

### 8. Why should component names start with uppercase letters?

Uppercase JSX tags are treated as references to JavaScript components, while lowercase tags are generally treated as HTML or custom elements.

### 9. What is the purpose of `children`?

The `children` prop provides access to the content placed between a component's opening and closing tags.

### 10. What is Vite?

Vite is a frontend development and build tool commonly used to develop and bundle React applications.

### 11. What is an SPA?

A Single Page Application loads an initial HTML document and updates its interface dynamically without full page reloads during typical client-side navigation.

### 12. What is component composition?

Component composition is the practice of combining smaller components to build larger and more complex interfaces.

### 13. Why should we avoid array indexes as keys?

Array indexes can refer to different items after insertion, deletion, or reordering, which can cause incorrect component identity in some situations.

### 14. What is the difference between `onClick={handleClick}` and `onClick={handleClick()}`?

`onClick={handleClick}` passes a function to execute when clicked. `onClick={handleClick()}` calls the function immediately during rendering.

### 15. What is declarative UI?

Declarative UI means describing what the interface should look like for the current data, leaving React to handle the necessary DOM updates.

---

## Practice Tasks

- [ ] Create a React project using Vite.
- [ ] Create `Navbar`, `ProductList`, `ProductCard`, and `Footer` components.
- [ ] Pass product information using props.
- [ ] Use destructuring to receive props.
- [ ] Render an array of products using `map()`.
- [ ] Add a stable `key` to every mapped element.
- [ ] Display a message when the product list is empty.
- [ ] Add a button with an `onClick` handler.
- [ ] Add an input with an `onChange` handler.
- [ ] Create a reusable card component that accepts `children`.

## Summary

React fundamentals provide the foundation for building component-based web applications.

The main concepts are:

- **React:** A library for building user interfaces.
- **Vite:** A development and build tool.
- **JSX:** HTML-like syntax inside JavaScript.
- **Components:** Reusable UI building blocks.
- **Props:** Data passed between components.
- **Conditional Rendering:** Displaying UI based on conditions.
- **Lists and Keys:** Rendering collections with stable identities.
- **Events:** Responding to user interactions.
- **Reusable Components:** Building maintainable interfaces through composition.

**Next learning step:** React State (`useState`) and the component lifecycle through Hooks such as `useEffect`.
