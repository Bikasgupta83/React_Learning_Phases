# Advanced React — Complete Study Notes

These notes cover five important Advanced React topics: Context API, `useReducer`, Context + Reducer, Reusable UI Patterns, and Error Handling.

## Table of Contents

1. [Context API](#1-context-api)
2. [useReducer](#2-usereducer)
3. [Context + Reducer](#3-context--reducer)
4. [Reusable UI Patterns](#4-reusable-ui-patterns)
   - Modal
   - Dropdown
   - Tabs
   - Accordion
   - Pagination
5. [Error Handling](#5-error-handling)
6. [Interview Questions](#6-interview-questions)

---

# 1. Context API

## 1.1 What is Context API?

Context API is a React feature that allows us to share data between components without passing props manually through every intermediate component.

It is useful when multiple components need access to the same information, such as:

- User information
- Theme (light or dark)
- Authentication status
- Shopping cart data
- Application settings

### Example: Prop Drilling

Prop drilling occurs when we pass data through multiple components, even though some intermediate components do not use that data.

```jsx
function App() {
  const username = "Bikas";

  return <Navbar username={username} />;
}

function Navbar({ username }) {
  return <Profile username={username} />;
}

function Profile({ username }) {
  return <h2>Welcome, {username}</h2>;
}
```

In this example, `Navbar` only forwards `username` to `Profile`.

Context API allows `Profile` to access the username directly.

## 1.2 Three Main Parts of Context API

Context API uses three important concepts:

1. `createContext()`
2. Provider
3. `useContext()`

### Step 1: Create a Context

`createContext()` creates a context object that can be used to share a value.

```jsx
import { createContext } from "react";

export const UserContext = createContext(null);
```

**Explanation:**

- `createContext()` creates the context.
- `UserContext` is the context object.
- `null` is the default value used when no matching Provider exists above the consumer.

The default value is a fallback; it is not automatically managed state.

### Step 2: Provide the Value

The Provider makes a value available to components rendered beneath it.

```jsx
import { useState } from "react";
import { UserContext } from "./UserContext";
import Profile from "./Profile";

function App() {
  const [name, setName] = useState("Bikas");

  return (
    <UserContext.Provider value={{ name, setName }}>
      <Profile />
    </UserContext.Provider>
  );
}

export default App;
```

**Explanation:**

- `useState()` stores the user's name.
- `value` contains the data shared through Context.
- `Profile` can access the data without receiving props from `App`.

### Step 3: Consume the Context

`useContext()` reads the value from the closest matching Provider above the component.

```jsx
import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile() {
  const { name, setName } = useContext(UserContext);

  return (
    <div>
      <h2>Welcome, {name}</h2>

      <button onClick={() => setName("Rahul")}>
        Change Name
      </button>
    </div>
  );
}

export default Profile;
```

When the button is clicked, `setName("Rahul")` updates the state in `App`. The context value changes, and the consuming component receives the updated name.

## 1.3 How Context API Works

The data flow is:

1. Create a context using `createContext()`.
2. Store the data using `useState()` or another state-management method.
3. Wrap the required components with the Provider.
4. Pass the shared data through the Provider's `value`.
5. Read the value using `useContext()`.
6. Update the data using a state setter or function provided through Context.

Example component tree:

```text
App
└── UserContext.Provider
    └── Navbar
        └── Profile
```

`Navbar` does not need to receive or forward the username. `Profile` can access it directly because it is inside the Provider.

## 1.4 Passing Functions Through Context

Context can share functions as well as values.

```jsx
<UserContext.Provider
  value={{
    name,
    setName,
    changeName: () => setName("Rahul")
  }}
>
  <Profile />
</UserContext.Provider>
```

Consume the function:

```jsx
const { name, changeName } = useContext(UserContext);

return (
  <div>
    <h2>{name}</h2>
    <button onClick={changeName}>Change Name</button>
  </div>
);
```

**Important:** Use `onClick={changeName}` rather than `onClick={changeName()}`. The first passes the function to the event handler; the second calls it immediately during rendering.

## 1.5 When Should We Use Context API?

Use Context when several components need access to shared data and passing props through every intermediate component becomes inconvenient.

Avoid using Context automatically for every value. Props are often simpler when data is needed by only a few nearby components.

### Advantages

- Reduces prop drilling.
- Makes shared data accessible to deeply nested components.
- Can share values and functions.
- Works with React's built-in features.

### Common Mistakes

- Forgetting to wrap the consumer with a Provider.
- Creating a new context object inside a component on every render.
- Assuming Context automatically saves data after a page reload.
- Using Context as a security mechanism.
- Putting all application state into one unnecessarily large context.

### Interview Note

**Question:** What is the difference between props and Context API?

**Answer:** Props pass data directly from a parent to a child. Context allows descendant components to access shared values without explicitly forwarding those values through every intermediate component.

---

# 2. useReducer

## 2.1 What is useReducer?

`useReducer` is a React Hook used to manage state through a reducer function.

It is useful when state updates involve multiple actions or more complicated transition logic.

For example, a counter might support increment, decrement, and reset actions. A shopping cart might support adding products, removing products, and changing quantities.

### Syntax

```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

There are three main parts:

- `state`: the current state.
- `dispatch`: sends an action to the reducer.
- `reducer`: determines the next state based on the current state and the action.

## 2.2 Step-by-Step Counter Example

### Step 1: Import useReducer

```jsx
import { useReducer } from "react";
```

### Step 2: Define the Initial State

```jsx
const initialState = 0;
```

The initial counter value is zero.

### Step 3: Create the Reducer Function

```jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + 1;

    case "decrement":
      return state - 1;

    case "reset":
      return initialState;

    default:
      return state;
  }
}
```

**Explanation:**

- `state` represents the current counter value.
- `action` describes what the user wants to do.
- `action.type` identifies the requested operation.
- `return` provides the next state.
- `default` returns the current state for an unrecognized action.

A reducer should be a pure function: it should not modify the existing state or perform side effects such as API calls.

### Step 4: Initialize the Reducer

```jsx
const [count, dispatch] = useReducer(
  reducer,
  initialState
);
```

React initializes the state using `initialState` and provides a `dispatch` function.

### Step 5: Dispatch Actions

```jsx
<button
  onClick={() => dispatch({ type: "increment" })}
>
  Increment
</button>

<button
  onClick={() => dispatch({ type: "decrement" })}
>
  Decrement
</button>

<button
  onClick={() => dispatch({ type: "reset" })}
>
  Reset
</button>
```

When a button is clicked, React processes the action through the reducer and updates the state.

## 2.3 Complete Counter Example

```jsx
import { useReducer } from "react";

const initialState = 0;

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + 1;

    case "decrement":
      return state - 1;

    case "reset":
      return initialState;

    default:
      return state;
  }
}

function Counter() {
  const [count, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div>
      <h2>Count: {count}</h2>

      <button
        onClick={() => dispatch({ type: "increment" })}
      >
        Increment
      </button>

      <button
        onClick={() => dispatch({ type: "decrement" })}
      >
        Decrement
      </button>

      <button
        onClick={() => dispatch({ type: "reset" })}
      >
        Reset
      </button>
    </div>
  );
}

export default Counter;
```

## 2.4 Passing Data Through an Action

Actions can carry additional information, commonly stored in a property named `payload`.

```jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + action.payload;

    default:
      return state;
  }
}
```

Dispatch an action:

```jsx
dispatch({
  type: "increment",
  payload: 5
});
```

If the current state is `10`, the next state becomes `15`.

`payload` is a conventional property name, not a special React keyword.

## 2.5 Managing Object State

A reducer can manage multiple related properties in a single state object.

```jsx
const initialState = {
  name: "Bikas",
  age: 22
};

function reducer(state, action) {
  switch (action.type) {
    case "changeName":
      return {
        ...state,
        name: action.payload
      };

    case "increaseAge":
      return {
        ...state,
        age: state.age + 1
      };

    default:
      return state;
  }
}
```

The spread operator (`...state`) preserves existing properties while the specified property is updated.

For example:

```js
// Before
{ name: "Bikas", age: 22 }

// After changeName
{ name: "Rahul", age: 22 }
```

Do not mutate the existing state object directly.

## 2.6 useState vs useReducer

| useState | useReducer |
|---|---|
| Good for simple state | Good for complex state transitions |
| Uses a setter function | Uses a reducer and dispatch |
| Update logic often appears in event handlers | Update logic is centralized in the reducer |
| Example: toggle a menu | Example: shopping cart or multi-step form |

Neither Hook is universally better. Choose the simpler approach that fits the state logic.

### Interview Note

**Question:** What happens when we call `dispatch()`?

**Answer:** We send an action to the reducer. The reducer calculates the next state, and React updates the component if the state changes.

---

# 3. Context + Reducer

## 3.1 What Is Context + Reducer?

Context + Reducer combines two built-in React features:

- **Context API:** shares state and dispatch with descendant components.
- **useReducer:** manages the state and defines how it changes.

This pattern is useful when multiple components need access to the same state and several actions can modify that state.

For example, a shopping cart may need to share its items with a navbar, product list, and cart page.

## 3.2 Step-by-Step Implementation

### Step 1: Create a Context

Create `CartContext.jsx`.

```jsx
import { createContext } from "react";

export const CartContext = createContext(null);
```

### Step 2: Create the Reducer

Create `cartReducer.js`.

```jsx
export const initialState = {
  items: []
};

export function cartReducer(state, action) {
  switch (action.type) {
    case "add":
      return {
        ...state,
        items: [...state.items, action.payload]
      };

    case "remove":
      return {
        ...state,
        items: state.items.filter(
          item => item.id !== action.payload
        )
      };

    case "clear":
      return {
        ...state,
        items: []
      };

    default:
      return state;
  }
}
```

The reducer supports three actions:

- `add`: adds a product.
- `remove`: removes a product using its ID.
- `clear`: removes all products.

This simple example allows duplicate products. A production cart might instead increase the quantity of an existing product.

### Step 3: Create a Provider Component

Create `CartProvider.jsx`.

```jsx
import { useReducer } from "react";
import { CartContext } from "./CartContext";
import {
  cartReducer,
  initialState
} from "./cartReducer";

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
```

The Provider owns the reducer state and makes both `state` and `dispatch` available to its descendants.

### Step 4: Create a Custom Hook

Create `useCart.js`.

```jsx
import { useContext } from "react";
import { CartContext } from "./CartContext";

export function useCart() {
  const context = useContext(CartContext);

  if (context === null) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
```

The custom Hook simplifies context consumption and gives a clear error if used outside the Provider.

### Step 5: Wrap the Application

```jsx
import { CartProvider } from "./CartProvider";
import ProductList from "./ProductList";
import Cart from "./Cart";

function App() {
  return (
    <CartProvider>
      <ProductList />
      <Cart />
    </CartProvider>
  );
}

export default App;
```

Both components can now access the cart state.

### Step 6: Dispatch an Action

Example `ProductList.jsx`:

```jsx
import { useCart } from "./useCart";

function ProductList() {
  const { dispatch } = useCart();

  const product = {
    id: 1,
    name: "Keyboard"
  };

  return (
    <button
      onClick={() =>
        dispatch({
          type: "add",
          payload: product
        })
      }
    >
      Add Keyboard
    </button>
  );
}

export default ProductList;
```

### Step 7: Read the Shared State

Example `Cart.jsx`:

```jsx
import { useCart } from "./useCart";

function Cart() {
  const { state, dispatch } = useCart();

  return (
    <div>
      <h2>Cart: {state.items.length} items</h2>

      {state.items.map(item => (
        <p key={item.id}>{item.name}</p>
      ))}

      <button
        onClick={() => dispatch({ type: "clear" })}
      >
        Clear Cart
      </button>
    </div>
  );
}

export default Cart;
```

When a product is added, the shared state changes and the components consuming the context can render the updated cart.

## 3.3 Suggested Folder Structure

```text
src/
├── context/
│   ├── CartContext.jsx
│   ├── CartProvider.jsx
│   ├── cartReducer.js
│   └── useCart.js
├── components/
│   ├── ProductList.jsx
│   └── Cart.jsx
├── App.jsx
└── main.jsx
```

## 3.4 Advantages

- Keeps state transition logic separate from UI components.
- Avoids passing shared state through multiple layers of props.
- Uses built-in React features without an external state library.
- Makes actions easier to understand and test.

## 3.5 Important Considerations

- Context does not automatically persist state after a page reload.
- A context value change can cause its consumers to re-render.
- A single huge context can become difficult to maintain.
- Large applications may benefit from separating unrelated contexts.
- This pattern is not automatically better than props or `useState` for small components.

### Interview Note

**Question:** Why combine Context API with `useReducer`?

**Answer:** Context distributes state and dispatch to descendant components, while `useReducer` centralizes the logic for state transitions. Together, they provide a useful shared-state pattern without an external library.

---

# 4. Reusable UI Patterns

## 4.1 What Are Reusable UI Patterns?

Reusable UI patterns are components that implement common interactions and can be reused with different data or content.

Examples include:

- Modal
- Dropdown
- Tabs
- Accordion
- Pagination

The main idea is to separate a component's behavior from the content displayed inside it.

Benefits include less duplicated code, consistent behavior, and easier maintenance.

## 4.2 Modal

### Definition

A modal is a dialog displayed above the current page. It is commonly used for confirmation messages, login forms, or additional information.

### Step 1: Create the Modal Component

Create `Modal.jsx`.

```jsx
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
      >
        {children}

        <button onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;
```

### Step 2: Use the Modal

```jsx
import { useState } from "react";
import Modal from "./Modal";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <h2>Delete Product?</h2>
        <p>Are you sure you want to delete this product?</p>
      </Modal>
    </div>
  );
}

export default App;
```

### Important Concepts

- `isOpen` controls visibility.
- `onClose` lets the child request that the parent close it.
- `children` allows different content to be placed inside the same modal.

The example focuses on basic rendering. A production modal should also consider focus management, Escape-key handling, focus restoration, and accessible labeling.

## 4.3 Dropdown

### Definition

A dropdown displays a list of options when the user opens it.

Examples include category selection, sorting, and filtering.

### Example

```jsx
import { useState } from "react";

function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("All");

  const options = [
    "All",
    "Electronics",
    "Clothing",
    "Books"
  ];

  function handleSelect(option) {
    setSelected(option);
    setIsOpen(false);
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(open => !open)}
        aria-expanded={isOpen}
      >
        {selected} ▼
      </button>

      {isOpen && (
        <ul>
          {options.map(option => (
            <li key={option}>
              <button
                onClick={() => handleSelect(option)}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>Selected: {selected}</p>
    </div>
  );
}

export default Dropdown;
```

### Explanation

1. `isOpen` determines whether the menu is visible.
2. `selected` stores the selected option.
3. `map()` renders each option.
4. `handleSelect()` updates the selection and closes the menu.
5. `key={option}` provides a stable key for each list item.

For production use, consider keyboard navigation, focus behavior, and closing the menu when the user clicks outside it.

## 4.4 Tabs

### Definition

Tabs let users switch between multiple sections of content without navigating to a different page.

Examples include Overview, Details, and Reviews.

### Example

```jsx
import { useState } from "react";

function Tabs() {
  const [activeTab, setActiveTab] = useState("Overview");

  const tabContent = {
    Overview: "This is the product overview.",
    Details: "Here are the product specifications.",
    Reviews: "Here are the customer reviews."
  };

  return (
    <div>
      {Object.keys(tabContent).map(tab => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          aria-pressed={activeTab === tab}
        >
          {tab}
        </button>
      ))}

      <div>
        <h3>{activeTab}</h3>
        <p>{tabContent[activeTab]}</p>
      </div>
    </div>
  );
}

export default Tabs;
```

### Explanation

1. `activeTab` stores the selected tab.
2. `Object.keys()` returns the tab names.
3. `map()` renders a button for every tab.
4. Clicking a button updates `activeTab`.
5. `tabContent[activeTab]` displays the corresponding content.

For fully accessible tabs, use appropriate tab roles, selected states, and keyboard navigation.

## 4.5 Accordion

### Definition

An accordion expands or collapses content when a user interacts with a heading.

It is commonly used for FAQs and settings.

### Example

```jsx
import { useState } from "react";

function Accordion() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(open => !open)}
        aria-expanded={isOpen}
      >
        What is React? {isOpen ? "−" : "+"}
      </button>

      {isOpen && (
        <p>
          React is a JavaScript library for building
          user interfaces.
        </p>
      )}
    </div>
  );
}

export default Accordion;
```

### Explanation

- `false` means the answer is hidden.
- `true` means the answer is visible.
- Clicking the button toggles the state.
- Conditional rendering displays the answer only when the accordion is open.

This example handles one question. A reusable FAQ component can accept an array of questions and answers.

## 4.6 Pagination

### Definition

Pagination divides a large collection of items into smaller pages.

For example, instead of displaying 100 products at once, we can display 10 products per page.

### Important Formulas

Total pages:

```js
const totalPages = Math.ceil(
  totalItems / itemsPerPage
);
```

Starting index:

```js
const startIndex = (currentPage - 1) * itemsPerPage;
```

The `Math.ceil()` function rounds up so that any remaining items get their own page.

### Example

```jsx
import { useState } from "react";

const products = Array.from(
  { length: 25 },
  (_, index) => `Product ${index + 1}`
);

function Pagination() {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const totalPages = Math.ceil(
    products.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentProducts = products.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div>
      <ul>
        {currentProducts.map(product => (
          <li key={product}>{product}</li>
        ))}
      </ul>

      <button
        disabled={currentPage === 1}
        onClick={() =>
          setCurrentPage(page => page - 1)
        }
      >
        Previous
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() =>
          setCurrentPage(page => page + 1)
        }
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
```

### Explanation

1. `currentPage` stores the active page.
2. `itemsPerPage` determines how many products to show.
3. `totalPages` calculates the number of pages.
4. `startIndex` identifies where the current page begins.
5. `slice()` extracts the products for the current page.
6. The Previous and Next buttons update `currentPage`.
7. `disabled` prevents navigation beyond the first or last page.

For large datasets, server-side pagination is often preferable to loading every record into the browser.

## 4.7 Reusable UI Pattern Summary

| Pattern | Main State | Typical Use |
|---|---|---|
| Modal | `isOpen` | Dialogs and confirmations |
| Dropdown | `isOpen`, `selected` | Menus and filters |
| Tabs | `activeTab` | Switching content |
| Accordion | `isOpen` or open item ID | FAQs and expandable sections |
| Pagination | `currentPage` | Large lists and product grids |

### Interview Note

**Question:** How do you make a React component reusable?

**Answer:** Separate its behavior from its content, accept configurable values through props, use `children` when flexible content is needed, and keep the component's responsibilities focused.

---

# 5. Error Handling

## 5.1 What Is Error Handling in React?

Error handling helps an application respond gracefully when something goes wrong rather than leaving users with a broken interface.

Errors can occur while:

- Rendering a component.
- Fetching data from an API.
- Processing form submissions.
- Loading external resources.
- Accessing unexpected or missing data.

React uses different approaches for different types of errors. Two important concepts are **Error Boundaries** and **resilient UI**.

## 5.2 What Is an Error Boundary?

An Error Boundary is a React component that catches certain errors thrown by its descendant components during rendering and displays fallback UI.

Instead of allowing a rendering error to break a larger part of the application, the boundary can display a friendly message.

Error Boundaries use class-component lifecycle methods, even when the rest of the application uses function components.

The two important methods are:

- `static getDerivedStateFromError(error)`: updates state so fallback UI can be rendered.
- `componentDidCatch(error, info)`: can be used to log error information.

## 5.3 Create an Error Boundary

Create `ErrorBoundary.jsx`.

```jsx
import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, info) {
    console.error("Caught rendering error:", error);
    console.error("Component details:", info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <p>Please try again later.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

### Step-by-Step Explanation

**Step 1: Initialize state**

```jsx
this.state = {
  hasError: false
};
```

Initially, no error has been caught.

**Step 2: Update the state after a rendering error**

```jsx
static getDerivedStateFromError(error) {
  return { hasError: true };
}
```

React uses this state to render the fallback UI.

**Step 3: Log the error**

```jsx
componentDidCatch(error, info) {
  console.error(error, info.componentStack);
}
```

This method is useful for logging errors and investigating component failures.

**Step 4: Display fallback UI**

```jsx
if (this.state.hasError) {
  return <h2>Something went wrong.</h2>;
}
```

If a descendant throws an error during rendering, the boundary can display this fallback instead of that descendant's normal UI.

**Step 5: Render the children normally**

```jsx
return this.props.children;
```

When there is no caught error, the boundary renders its child components.

## 5.4 Use the Error Boundary

```jsx
import ErrorBoundary from "./ErrorBoundary";
import Profile from "./Profile";

function App() {
  return (
    <div>
      <h1>My Application</h1>

      <ErrorBoundary>
        <Profile />
      </ErrorBoundary>
    </div>
  );
}

export default App;
```

If `Profile` throws a supported rendering error, the boundary can display its fallback UI.

You can wrap individual sections of the application in separate boundaries to keep one failing section from replacing the entire page.

## 5.5 What Error Boundaries Do Not Catch

Error Boundaries do not automatically catch every kind of error.

They generally do not catch errors from:

- Event handlers.
- Asynchronous callbacks such as `setTimeout`.
- Promise rejections.
- Server-side rendering.
- The boundary itself.

Handle those errors using the appropriate technique.

For example, use `try...catch` for errors in an asynchronous event handler.

```jsx
async function handleSubmit() {
  try {
    const response = await fetch("/api/profile");

    if (!response.ok) {
      throw new Error("Failed to load profile");
    }

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

A caught error in an event handler does not automatically activate an Error Boundary. If you need to display an error, update component state accordingly.

## 5.6 Handling API Loading and Error States

When fetching API data, your UI should handle at least three states:

1. Loading
2. Success
3. Error

Example:

```jsx
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p role="alert">Error: {error}</p>;
  }

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default Users;
```

### Explanation

- `loading` indicates that the request is in progress.
- `error` stores an error message if the request fails.
- `users` stores the successfully fetched data.
- `try...catch` handles request and parsing failures.
- `finally` runs whether the request succeeds or fails.
- `response.ok` checks whether the HTTP response has a successful status.

For production applications, consider request cancellation or guarding against stale results when components unmount or requests overlap.

## 5.7 What Is Resilient UI?

Resilient UI means designing an interface that continues to be useful when some part of the application fails.

Useful techniques include:

- Displaying loading indicators.
- Showing friendly error messages.
- Providing retry buttons.
- Validating user input.
- Handling empty data.
- Using Error Boundaries around important sections.
- Avoiding blank screens when nonessential content fails.

For example, if a dashboard's chart fails to load, the user profile and navigation should still work when those sections are outside the failing boundary.

### Interview Note

**Question:** What is the difference between an Error Boundary and `try...catch`?

**Answer:** Error Boundaries catch supported errors in descendant React rendering and lifecycle work. `try...catch` handles errors thrown within the synchronous code inside its `try` block, including awaited promise failures when used in an `async` function. Neither technique automatically catches every error everywhere.

---

# 6. Interview Questions

## Context API

**Q1. What is Context API?**

Context API shares values with descendant components without passing them through every intermediate component.

**Q2. What is the purpose of `createContext()`?**

It creates a context object that can be used to provide and consume a shared value.

**Q3. What is the role of a Provider?**

A Provider makes a value available to components beneath it in the component tree.

**Q4. What does `useContext()` do?**

It reads the value from the closest matching Provider above the component.

## useReducer

**Q5. What is a reducer?**

A reducer is a function that receives the current state and an action and returns the next state.

**Q6. What is `dispatch()`?**

It sends an action to the reducer.

**Q7. What is `payload`?**

It is a commonly used action property for carrying additional data.

## Context + Reducer

**Q8. Why combine Context and `useReducer`?**

Context shares the state and dispatch function, while the reducer centralizes the rules for updating that state.

**Q9. Does Context persist state after refreshing the browser?**

No. Context itself does not persist state. Persistence requires another mechanism, such as local storage or a backend.

## Reusable UI Patterns

**Q10. What makes a component reusable?**

It accepts configurable props or children and separates reusable behavior from specific content.

**Q11. Why use `key` when rendering lists?**

Keys help React identify list items across renders.

**Q12. How does pagination work?**

It calculates the total pages and selects the subset of items corresponding to the current page.

## Error Handling

**Q13. What is an Error Boundary?**

A component that catches supported errors in descendant rendering and displays fallback UI.

**Q14. Can an Error Boundary catch errors from every event handler?**

No. Event-handler errors must be handled separately.

**Q15. Why should API requests handle loading and error states?**

They help users understand what is happening and prevent the interface from becoming confusing when a request fails.

---

# Final Revision

| Topic | Remember These Concepts |
|---|---|
| Context API | `createContext`, Provider, `useContext` |
| useReducer | `useReducer`, reducer, state, action, dispatch, payload |
| Context + Reducer | Shared state, Provider, custom Hook, centralized updates |
| Reusable UI Patterns | Props, `children`, state, conditional rendering, list rendering |
| Error Handling | Error Boundaries, `try...catch`, loading, error and fallback UI |

## Recommended Practice Projects

1. **Context API:** Create a theme switcher with light and dark modes.
2. **useReducer:** Create a counter with increment, decrement, reset, and add-by-value actions.
3. **Context + Reducer:** Create a shopping cart shared between a product list and cart component.
4. **Reusable UI Patterns:** Build a modal, dropdown, tabs, FAQ accordion, and paginated product list.
5. **Error Handling:** Build an API data viewer with loading, success, error, retry, and Error Boundary fallback states.

**Learning tip:** Build each example in a separate component first. Once it works, split it into smaller files and practice explaining how data flows through your application.