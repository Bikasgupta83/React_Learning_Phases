# 1. React State and Forms

## 1.1. useState Hook

### 1.1.1. Definition
`useState` is a React Hook that allows us to store and update data inside a component.

When the state changes, React re-renders the component to display the updated value.

### 1.1.2. Syntax

```jsx
const [state, setState] = useState(initialValue);
```

- `state`: Stores the current value.
- `setState`: Updates the state value.
- `initialValue`: The starting value of the state.
- `useState`: A React Hook used to manage state.

### 1.1.3. Example: Counter

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;
```

### 1.1.4. How It Works

1. Initially, `count` is `0`.
2. When the button is clicked, `setCount` updates the state.
3. React re-renders the component.
4. The updated count appears on the screen.

### 1.1.5. Important Points

- State stores data that can change over time.
- Never update state directly.
- Use the setter function to update state.
- Updating state can cause a re-render.
- Each component can have multiple state variables.

### 1.1.6. Example: Toggle a Message

```jsx
import { useState } from "react";

function ToggleMessage() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        Toggle Message
      </button>

      {show && <p>Hello, React!</p>}
    </div>
  );
}

export default ToggleMessage;
```

Here, `show` decides whether the message appears on the screen.

---

## 1.2. State Update Patterns

### 1.2.1. Definition

State update patterns are different ways of updating state in React safely and correctly.

Two important patterns are:

1. Functional state updates.
2. Immutable state updates.

### 1.2.2. 2.1 Functional State Updates

**Definition:** A functional update uses the previous state value to calculate the next state value.

### 1.2.3. Syntax

```jsx
setState((previousState) => {
  return newState;
});
```

### 1.2.4. Example

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount((prevCount) => prevCount + 1);
  }

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={increaseCount}>Increase</button>
    </div>
  );
}

export default Counter;
```

Here, `prevCount` contains the previous state value. React uses it to calculate the next value.

### 1.2.5. Why Use Functional Updates?

When the new state depends on the previous state, functional updates are safer and more reliable.

For example, to increase the count three times in one event:

```jsx
function increaseThreeTimes() {
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
}
```

Each update uses the result of the previous update, so the count increases by three.

### 1.2.6. 2.2 Immutable State Updates

**Definition:** An immutable update means creating a new object or array instead of directly changing the existing state.

React state should be treated as read-only.

### 1.2.7. Example: Updating an Object

```jsx
import { useState } from "react";

function UserProfile() {
  const [user, setUser] = useState({
    name: "Bikas",
    age: 22
  });

  function updateAge() {
    setUser({
      ...user,
      age: 23
    });
  }

  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>

      <button onClick={updateAge}>Update Age</button>
    </div>
  );
}

export default UserProfile;
```

The spread operator (`...user`) copies the existing properties. Then, `age` is updated in the new object.

### 1.2.8. Example: Updating an Array

```jsx
import { useState } from "react";

function Skills() {
  const [skills, setSkills] = useState(["HTML", "CSS"]);

  function addSkill() {
    setSkills([...skills, "JavaScript"]);
  }

  return (
    <div>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <button onClick={addSkill}>Add Skill</button>
    </div>
  );
}

export default Skills;
```

`[...skills, "JavaScript"]` creates a new array containing the existing skills and the new skill.

### 1.2.9. Common Array Update Methods

| Operation | Method |
|---|---|
| Add an item | `[...items, newItem]` |
| Remove an item | `items.filter(...)` |
| Update an item | `items.map(...)` |
| Copy an array | `[...items]` |

### 1.2.10. Important Points

- Use functional updates when the next value depends on the previous state.
- Do not directly modify objects or arrays stored in state.
- Use the spread operator, `map()`, and `filter()` to create updated copies.
- Functional updates and immutable updates solve different problems, but they can be used together.

---

## 1.3. Controlled Forms

### 1.3.1. Definition

A controlled form is a form in which React state controls the value of an input field.

Whenever the user types or changes a value, an event handler updates the state.

### 1.3.2. Basic Syntax

```jsx
const [name, setName] = useState("");

<input
  value={name}
  onChange={(event) => setName(event.target.value)}
/>
```

- `value`: Displays the value stored in state.
- `onChange`: Runs when the input value changes.
- `event.target.value`: Gets the current input value.

### 1.3.3. 3.1 Text Input

```jsx
import { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");

  return (
    <div>
      <label>Name: </label>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      />

      <p>Your name: {name}</p>
    </div>
  );
}

export default NameForm;
```

As the user types, React updates the state and displays the new value.

### 1.3.4. 3.2 Select Input

A `<select>` element allows the user to choose an option.

```jsx
import { useState } from "react";

function CourseForm() {
  const [course, setCourse] = useState("React");

  return (
    <div>
      <select
        value={course}
        onChange={(event) => setCourse(event.target.value)}
      >
        <option value="HTML">HTML</option>
        <option value="CSS">CSS</option>
        <option value="React">React</option>
      </select>

      <p>Selected course: {course}</p>
    </div>
  );
}

export default CourseForm;
```

### 1.3.5. 3.3 Checkbox

A checkbox uses the `checked` property to control whether it is selected.

```jsx
import { useState } from "react";

function TermsForm() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={accepted}
          onChange={(event) => setAccepted(event.target.checked)}
        />
        I accept the terms
      </label>

      <p>Accepted: {accepted ? "Yes" : "No"}</p>
    </div>
  );
}

export default TermsForm;
```

**Remember:**
- Use `event.target.value` for text inputs and select fields.
- Use `event.target.checked` for checkboxes.

### 1.3.6. 3.4 Textarea

A `<textarea>` allows users to enter multiple lines of text.

```jsx
import { useState } from "react";

function FeedbackForm() {
  const [feedback, setFeedback] = useState("");

  return (
    <div>
      <textarea
        value={feedback}
        onChange={(event) => setFeedback(event.target.value)}
        placeholder="Write your feedback"
      />

      <p>{feedback}</p>
    </div>
  );
}

export default FeedbackForm;
```

In React, a controlled `<textarea>` uses `value` and `onChange`.

### 1.3.7. 3.5 Form Submission

Use `onSubmit` to handle form submission. Calling `event.preventDefault()` prevents the browser from reloading the page.

```jsx
import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    alert(`Submitted email: ${email}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter email"
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default LoginForm;
```

The `required` attribute tells the browser that the field must be filled in before submission.

### 1.3.8. 3.6 Form Validation

**Definition:** Form validation checks whether the user's input follows the required rules before the form is accepted.

For example, a name field should not be empty.

```jsx
import { useState } from "react";

function NameValidation() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "") {
      setError("Name is required");
      return;
    }

    setError("");
    alert(`Welcome, ${name}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(event) => {
          setName(event.target.value);
          setError("");
        }}
        placeholder="Enter your name"
      />

      <button type="submit">Submit</button>

      {error && <p>{error}</p>}
    </form>
  );
}

export default NameValidation;
```

Here, `trim()` removes whitespace from the beginning and end of a string. It helps prevent a user from submitting only spaces.

### 1.3.9. Important Points

- Controlled inputs use React state to manage their values.
- Use `value` for text inputs, select elements, and textareas.
- Use `checked` for checkboxes.
- Use `onChange` to update state.
- Use `onSubmit` to handle form submission.
- Use validation to check input before accepting it.

---

## 1.4. Lifting State Up

### 1.4.1. Definition

Lifting state up means moving state from a child component to their closest common parent component.

It is useful when two or more components need to share the same data.

### 1.4.2. Why Do We Need It?

Suppose a search input and a product list are separate components.

- The search input needs to store the search text.
- The product list needs that text to filter products.

We can store the search text in their common parent and pass it to both components through props.

### 1.4.3. Example

```jsx
import { useState } from "react";

const products = [
  "Laptop",
  "Mobile",
  "Keyboard",
  "Mouse"
];

function SearchInput({ search, setSearch }) {
  return (
    <input
      type="text"
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      placeholder="Search products"
    />
  );
}

function ProductList({ search }) {
  const filteredProducts = products.filter((product) =>
    product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ul>
      {filteredProducts.map((product) => (
        <li key={product}>{product}</li>
      ))}
    </ul>
  );
}

function App() {
  const [search, setSearch] = useState("");

  return (
    <div>
      <h2>Product Search</h2>

      <SearchInput search={search} setSearch={setSearch} />

      <ProductList search={search} />
    </div>
  );
}

export default App;
```

### 1.4.4. How It Works

1. `App` stores the search text in its state.
2. `App` passes `search` and `setSearch` to `SearchInput`.
3. `SearchInput` updates the search text.
4. `App` re-renders with the new state.
5. `ProductList` receives the updated search text and filters the products.

### 1.4.5. Important Points

- The parent component stores the shared state.
- Props pass data from parent to child.
- A child can receive a function through props to request a state update.
- Lifting state up helps keep shared data consistent.
- It avoids maintaining separate copies of the same shared state.

### 1.4.6. Simple Structure

```text
App (Parent)
 |
 |-- search state
 |
 |-- SearchInput (Child)
 |      |
 |      |-- Receives search and setSearch
 |
 |-- ProductList (Child)
        |
        |-- Receives search
```

---

## 1.5. State Structure

### 1.5.1. Definition

State structure means deciding which values should be stored in React state and how to organize them.

Good state structure makes components easier to understand, update, and maintain.

### 1.5.2. 5.1 Avoid Redundant State

**Definition:** Redundant state means storing data that can already be calculated from other state or props.

Avoid storing the same information in multiple places when it can be calculated.

### 1.5.3. Bad Example

```jsx
const [price, setPrice] = useState(100);
const [quantity, setQuantity] = useState(2);
const [total, setTotal] = useState(200);
```

Here, `total` depends on `price` and `quantity`. If one value changes and `total` is not updated correctly, the values can become inconsistent.

### 1.5.4. Better Example

```jsx
import { useState } from "react";

function ShoppingCart() {
  const [price, setPrice] = useState(100);
  const [quantity, setQuantity] = useState(2);

  const total = price * quantity;

  return (
    <div>
      <p>Price: ₹{price}</p>
      <p>Quantity: {quantity}</p>
      <p>Total: ₹{total}</p>

      <button onClick={() => setQuantity((prev) => prev + 1)}>
        Add One
      </button>
    </div>
  );
}

export default ShoppingCart;
```

Now, `total` is calculated automatically from the current `price` and `quantity`.

### 1.5.5. 5.2 Derived State

**Definition:** Derived state is a value that can be calculated from existing state or props.

For example:

```jsx
const [firstName, setFirstName] = useState("Bikas");
const [lastName, setLastName] = useState("Gupta");

const fullName = `${firstName} ${lastName}`;
```

Here, `fullName` is derived from `firstName` and `lastName`. It does not need its own state variable.

### 1.5.6. 5.3 Keep Related State Together

When multiple values belong to the same object, you can group them together.

```jsx
const [user, setUser] = useState({
  name: "Bikas",
  age: 22,
  city: "Mumbai"
});
```

To update one property without losing the others:

```jsx
setUser((prevUser) => ({
  ...prevUser,
  city: "Pune"
}));
```

The spread operator copies the existing properties, and `city` receives the new value.

### 1.5.7. 5.4 Avoid Unnecessary State

Do not use state for values that do not need to trigger a re-render.

For example, if a value is calculated from other values, use a regular variable or expression:

```jsx
const [quantity, setQuantity] = useState(3);
const price = 100;

const total = quantity * price;
```

Use state for data that changes and needs to affect what React displays.

### 1.5.8. Important Points

- Keep state simple and organized.
- Avoid storing duplicate information.
- Calculate derived values instead of storing them separately.
- Group related values when it makes updates easier.
- Update objects and arrays immutably.
- Store a value in state when React needs to remember it between renders and respond to its changes.

---

## 1.6. Quick Revision Table

| Topic | Simple Meaning |
|---|---|
| `useState` | Stores and updates component data |
| Setter function | Requests a state update |
| Re-render | React updates the component's displayed output |
| Functional update | Uses the previous state to calculate the next value |
| Immutable update | Creates a new object or array instead of modifying the existing one |
| Controlled form | A form whose input values are managed by React state |
| `onChange` | Handles input changes |
| `onSubmit` | Handles form submission |
| Validation | Checks whether user input follows the required rules |
| Lifting state up | Moves shared state to a common parent |
| Props | Pass data or functions from parent to child |
| Derived state | A value calculated from existing state or props |
| Redundant state | Data stored unnecessarily because it can be calculated |

---

## 1.7. Common React Interview Questions

### 1.7.1. Q1. What is `useState`?

`useState` is a React Hook that lets a component store and update state.

### 1.7.2. Q2. What happens when state changes?

React schedules a re-render so the component can display the updated state.

### 1.7.3. Q3. Why should we not directly modify state?

Directly modifying state can prevent React from correctly recognizing and displaying the update. We should use the setter function and create new objects or arrays when needed.

### 1.7.4. Q4. What is a functional state update?

It is a state update that receives the previous state and calculates the next value.

```jsx
setCount((prev) => prev + 1);
```

### 1.7.5. Q5. What is immutable updating?

It means creating a new object or array instead of changing the existing state object or array directly.

### 1.7.6. Q6. What is a controlled component?

A controlled input is an input whose value is managed by React state.

### 1.7.7. Q7. What is lifting state up?

It means moving shared state to the closest common parent of the components that need it.

### 1.7.8. Q8. What is derived state?

It is a value calculated from existing state or props instead of being stored separately.

### 1.7.9. Q9. What is the difference between `value` and `checked`?

- `value` controls the value of text inputs, select elements, and textareas.
- `checked` controls whether a checkbox is selected.

### 1.7.10. Q10. Why do we use `event.preventDefault()` in form submission?

It prevents the browser's default form submission behavior, such as reloading the page, so React can handle the submission.

---

## 1.8. Practice Tasks

Use these tasks to test your understanding:

- [ ] Create a counter with increase, decrease, and reset buttons.
- [ ] Create a show/hide password toggle.
- [ ] Create a controlled form with name, email, and password fields.
- [ ] Create a dropdown to select a course.
- [ ] Create a checkbox to accept terms and conditions.
- [ ] Add validation for an empty name field.
- [ ] Create a product search using lifting state up.
- [ ] Create a shopping cart that calculates the total price.
- [ ] Add and remove items from an array stored in state.
- [ ] Update one property of an object without losing the other properties.

## 1.9. Final Revision Tip

Remember these five rules:

1. Use `useState` when a component needs to remember changing data.
2. Use functional updates when the next state depends on the previous state.
3. Create new objects and arrays when updating state.
4. Use controlled inputs to keep form values synchronized with React state.
5. Lift shared state up and avoid storing values that can be calculated.

