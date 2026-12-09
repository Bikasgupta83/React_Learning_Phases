# React Hooks

## 1. useEffect Hook

### Definition
`useEffect` is a React Hook used to run side-effect code, such as fetching API data, starting timers, or adding event listeners.

### Syntax

```jsx
import { useEffect } from "react";

useEffect(() => {
  // Effect code

  return () => {
    // Optional cleanup code
  };
}, [dependencies]);
```

### Dependencies

| Syntax | Meaning |
|---|---|
| `useEffect(() => {})` | Runs after every committed render |
| `useEffect(() => {}, [])` | Runs after the initial mount |
| `useEffect(() => {}, [count])` | Runs after the initial mount and when `count` changes |

In development, React Strict Mode may run an extra setup and cleanup cycle to help detect bugs.

### Example: Run an Effect When State Changes

```jsx
import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count:", count);
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}

export default Counter;
```

**Explanation:**
- `useEffect` registers the effect.
- `[count]` is the dependency array.
- The effect runs after the initial mount and when `count` changes.

### Important Points
- Use `useEffect` to synchronize a component with external systems.
- Dependencies determine when the effect runs again.
- Return a cleanup function when the effect creates resources that need to be released.
- Do not use `useEffect` for every calculation or event handler.

---

## 2. API Fetching

### Definition
API fetching means requesting data from a server and displaying or using that data in a React component.

### Three Important States

- **Loading:** Data is being requested.
- **Success:** Data has been received.
- **Error:** Something went wrong during the request.

### Syntax

```jsx
const response = await fetch("API_URL");
const data = await response.json();
```

`fetch()` sends the request, and `response.json()` reads the response body as JavaScript data.

### Example: Fetch Products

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

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Products</h2>

      {products.map((product) => (
        <p key={product.id}>
          {product.title} - ${product.price}
        </p>
      ))}
    </div>
  );
}

export default Products;
```

### Explanation

1. `useState` stores products, loading status, and error information.
2. `useEffect` starts the request after the component mounts.
3. `fetch()` requests product data.
4. `response.ok` checks whether the HTTP response indicates success.
5. `response.json()` converts the response body to JavaScript data.
6. `setProducts()` stores the products.
7. `catch` handles errors.
8. `finally` stops the loading indicator.

### Important Points
- `fetch()` does not automatically reject the promise for HTTP errors such as `404` or `500`.
- Check `response.ok` before reading the response body.
- Always consider loading and error states.
- If a request depends on a changing value, include that value in the effect dependencies.

---

## 3. Effect Cleanup

### Definition
Effect cleanup is code that stops or removes something created by an effect when it is no longer needed.

Cleanup runs before an effect reruns because its dependencies changed and when the component unmounts.

### Syntax

```jsx
useEffect(() => {
  // Start something

  return () => {
    // Stop or clean it up
  };
}, [dependencies]);
```

### Example 1: Clear a Timer

```jsx
import { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return <h2>Seconds: {seconds}</h2>;
}

export default Timer;
```

**Explanation:**
- `setInterval()` runs code every second.
- `timerId` identifies the timer.
- `clearInterval()` stops the timer during cleanup.
- The functional update uses the previous state safely.

### Example 2: Remove an Event Listener

```jsx
import { useEffect, useState } from "react";

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <h2>Width: {width}px</h2>;
}

export default WindowWidth;
```

### Example 3: Cancel an API Request

```jsx
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      }
    }

    fetchUsers();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default Users;
```

### Common Cleanup Methods

| Resource | Cleanup |
|---|---|
| `setInterval()` | `clearInterval()` |
| `setTimeout()` | `clearTimeout()` |
| Event listener | `removeEventListener()` |
| Fetch request | `controller.abort()` |
| Subscription | Unsubscribe |

### Important Points
- Cleanup prevents unnecessary background work.
- Not every effect needs cleanup.
- Use cleanup when the effect creates a resource that must be stopped or released.

---

## 4. useRef Hook

### Definition
`useRef` is a React Hook that stores a mutable value between renders without causing a re-render when that value changes.

It is commonly used to access DOM elements or store values such as timer IDs.

### Syntax

```jsx
import { useRef } from "react";

const myRef = useRef(initialValue);

// Read or update the value
myRef.current;
```

### Example 1: Focus an Input

```jsx
import { useRef } from "react";

function SearchBox() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div>
      <input ref={inputRef} placeholder="Search..." />

      <button onClick={focusInput}>
        Focus Input
      </button>
    </div>
  );
}

export default SearchBox;
```

**Explanation:**
- `useRef(null)` creates a reference.
- `ref={inputRef}` connects it to the input element.
- `inputRef.current` points to the DOM element after it mounts.
- `.focus()` focuses the input.

### Example 2: Store a Timer ID

```jsx
import { useRef } from "react";

function TimerButton() {
  const timerRef = useRef(null);

  function startTimer() {
    timerRef.current = setTimeout(() => {
      console.log("Timer finished");
    }, 2000);
  }

  function stopTimer() {
    clearTimeout(timerRef.current);
  }

  return (
    <div>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
}

export default TimerButton;
```

### useState vs useRef

| useState | useRef |
|---|---|
| Stores values used by the UI | Stores mutable values that do not need to trigger a render |
| Updating state schedules a re-render | Updating `.current` does not trigger a re-render |
| Updated using a setter function | Updated using `.current` |
| Example: counter value | Example: DOM reference or timer ID |

### Important Points
- Use `useRef` to access DOM elements.
- Use `ref.current` to read or update the stored value.
- Changing `ref.current` does not re-render the component.
- Use `useState` when a change needs to update the displayed UI.

---

## 5. useMemo Hook

### Definition
`useMemo` remembers the result of a calculation between renders. React recalculates it when one of its dependencies changes.

This is called **memoization**.

### Syntax

```jsx
import { useMemo } from "react";

const result = useMemo(() => {
  return calculateSomething();
}, [dependencies]);
```

### Example: Calculate a Total

```jsx
import { useMemo, useState } from "react";

function ShoppingCart() {
  const [price, setPrice] = useState(100);
  const [quantity, setQuantity] = useState(2);

  const total = useMemo(() => {
    return price * quantity;
  }, [price, quantity]);

  return (
    <div>
      <p>Price: ₹{price}</p>
      <p>Quantity: {quantity}</p>
      <h2>Total: ₹{total}</h2>

      <button onClick={() => setPrice((prev) => prev + 10)}>
        Increase Price
      </button>

      <button onClick={() => setQuantity((prev) => prev + 1)}>
        Increase Quantity
      </button>
    </div>
  );
}

export default ShoppingCart;
```

### Explanation
- `useMemo` stores the calculated total.
- `[price, quantity]` contains the dependencies.
- When either dependency changes, React recalculates the total.
- If the dependencies remain unchanged, React can reuse the previous result.

### Important Points
- `useMemo` memoizes a value, not a function reference.
- It is useful for expensive calculations.
- It is an optimization, not a requirement.
- Simple calculations such as `price * quantity` usually do not need `useMemo`.

---

## 6. useCallback Hook

### Definition
`useCallback` remembers a function reference between renders until its dependencies change.

It is useful when a stable function reference helps optimize child components or other Hook dependencies.

### Syntax

```jsx
import { useCallback } from "react";

const myFunction = useCallback(() => {
  // Function logic
}, [dependencies]);
```

### Example

```jsx
import { useCallback, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const increaseCount = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={increaseCount}>
        Increase Count
      </button>

      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter name"
      />
    </div>
  );
}

export default Counter;
```

### Explanation
- `useCallback` memoizes the function reference.
- The empty dependency array is valid here because the callback uses a functional state update and does not read changing values from the component.
- Typing into the input re-renders the component, but React can reuse the same callback reference.

### useMemo vs useCallback

| useMemo | useCallback |
|---|---|
| Remembers a calculated value | Remembers a function reference |
| Useful for expensive calculations | Useful when stable function identity matters |
| `useMemo(() => value, [deps])` | `useCallback(() => action, [deps])` |

### Important Points
- Include reactive values used by the callback in its dependency array.
- `useCallback` does not stop the function from executing when called.
- Use it when stable function identity provides a real benefit.
- Do not use it for every function unnecessarily.

---

## 7. Custom Hooks

### Definition
A custom Hook is a JavaScript function that reuses React logic across components.

Its name must start with `use`, for example `useCounter`, `useToggle`, or `useFetch`.

### Syntax

```jsx
function useCustomHook() {
  // Use React Hooks here

  return value;
}
```

### Example 1: Create a useCounter Hook

Create a file named `useCounter.js`.

```jsx
import { useState } from "react";

function useCounter() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount((prev) => prev + 1);
  }

  function decrease() {
    setCount((prev) => prev - 1);
  }

  function reset() {
    setCount(0);
  }

  return { count, increase, decrease, reset };
}

export default useCounter;
```

Use the Hook in `Counter.jsx`.

```jsx
import useCounter from "./useCounter";

function Counter() {
  const { count, increase, decrease, reset } = useCounter();

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;
```

### Explanation
- `useCounter()` contains reusable counter logic.
- It returns the state and functions.
- The component uses those returned values.
- Another component can also call `useCounter()` without rewriting the counter logic.

### Example 2: Create a useToggle Hook

```jsx
import { useState } from "react";

function useToggle() {
  const [isOn, setIsOn] = useState(false);

  function toggle() {
    setIsOn((prev) => !prev);
  }

  return [isOn, toggle];
}

export default useToggle;
```

Use it in a component:

```jsx
import useToggle from "./useToggle";

function ToggleButton() {
  const [isOn, toggle] = useToggle();

  return (
    <div>
      <p>{isOn ? "ON" : "OFF"}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}

export default ToggleButton;
```

### Important Points
- Custom Hooks help reuse stateful logic.
- Their names must start with `use`.
- They can use built-in Hooks such as `useState` and `useEffect`.
- Call Hooks only at the top level of React components or custom Hooks.
- Each component calling a custom Hook has its own independent state unless shared state is managed separately.

---

## 8. Quick Revision Table

| Topic | Simple Definition |
|---|---|
| `useEffect` | Synchronizes a component with external systems |
| API fetching | Requests data from a server |
| Loading state | Indicates that a request is in progress |
| Error state | Stores or displays a request failure |
| Effect cleanup | Stops or removes resources created by an effect |
| `useRef` | Stores a mutable value without triggering a render |
| `useMemo` | Remembers a calculated value |
| `useCallback` | Remembers a function reference |
| Custom Hook | Reusable function containing React logic |

---

## 9. Common Interview Questions

**Q1. What is `useEffect`?**

`useEffect` is a React Hook used to synchronize a component with external systems, such as APIs, timers, and browser events.

**Q2. What is an effect dependency array?**

It tells React which reactive values an effect depends on. React reruns the effect when those values change.

**Q3. Why is cleanup important?**

Cleanup releases resources such as timers, event listeners, and subscriptions when they are no longer needed.

**Q4. What is the difference between `useState` and `useRef`?**

Updating state schedules a re-render, while updating `ref.current` does not.

**Q5. What is the difference between `useMemo` and `useCallback`?**

`useMemo` memoizes a calculated value. `useCallback` memoizes a function reference.

**Q6. What is a custom Hook?**

A custom Hook is a function starting with `use` that allows React logic to be reused across components.

**Q7. Should we use `useMemo` and `useCallback` everywhere?**

No. They are optimizations and should be used when they provide a clear benefit.

---

## 10. Practice Tasks

- [ ] Use `useEffect` to update the browser tab title when a counter changes.
- [ ] Fetch products and display loading, success, and error states.
- [ ] Create a timer using `setInterval()` and clean it up.
- [ ] Use `useRef` to focus an input when a button is clicked.
- [ ] Use `useMemo` to filter a large product list.
- [ ] Use `useCallback` with a memoized child component.
- [ ] Create a reusable `useCounter` custom Hook.
- [ ] Create a reusable `useToggle` custom Hook.

## Final Revision Tips

1. Use `useEffect` for synchronization with external systems.
2. Handle loading, success, and error states when fetching data.
3. Clean up timers, listeners, and other resources when needed.
4. Use `useRef` for DOM references and persistent values that do not need to trigger rendering.
5. Use `useMemo` for calculated values and `useCallback` for function references when optimization is helpful.
6. Use custom Hooks to reuse React logic across components.
