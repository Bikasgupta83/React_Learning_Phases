# JavaScript Prerequisites for React

This README covers the core concepts required before starting React.

The main prerequisites are:

1. HTML & CSS Fundamentals
2. Modern JavaScript ES6+
3. Array Methods
4. JavaScript Objects & Modules
5. Async JavaScript

---

# 1. HTML & CSS Fundamentals

Before learning React, you should understand how HTML structures a webpage and how CSS controls its appearance and layout.

---

## 1.1 Semantic HTML

Semantic HTML means using HTML elements according to their meaning and purpose.

### Common Semantic Elements

| Element     | Purpose                     |
| ----------- | --------------------------- |
| `<header>`  | Header of a page or section |
| `<nav>`     | Navigation links            |
| `<main>`    | Main content                |
| `<section>` | Section of related content  |
| `<article>` | Independent content         |
| `<aside>`   | Sidebar or related content  |
| `<footer>`  | Footer of a page or section |

### Example

```html
<header>
    <h1>My Website</h1>
</header>

<nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
</nav>

<main>
    <section>
        <h2>Products</h2>
        <p>Our latest products.</p>
    </section>
</main>

<footer>
    <p>Copyright 2026</p>
</footer>
```

### Why Semantic HTML?

* Improves accessibility
* Helps search engines understand the page
* Makes code easier to read
* Improves maintainability

### Interview Question

**Q: What is semantic HTML?**

Semantic HTML means using HTML elements according to their meaning and purpose, such as `<header>`, `<nav>`, `<main>`, `<article>`, and `<footer>`.

---

# 1.2 HTML Forms

Forms are used to collect user input.

### Common Form Elements

```html
<form>
<input>
<label>
<textarea>
<select>
<option>
<button>
```

### Example

```html
<form>

    <label for="username">Username</label>

    <input
        type="text"
        id="username"
        placeholder="Enter username"
    >

    <label for="email">Email</label>

    <input
        type="email"
        id="email"
        placeholder="Enter email"
    >

    <button type="submit">
        Submit
    </button>

</form>
```

### Important Input Types

```html
<input type="text">
<input type="email">
<input type="password">
<input type="number">
<input type="date">
<input type="checkbox">
<input type="radio">
<input type="file">
```

Forms are very important in React because React applications commonly contain:

* Login forms
* Registration forms
* Search forms
* Product forms
* Contact forms

---

# 1.3 CSS Flexbox

Flexbox is used to create **one-dimensional layouts**.

It can arrange elements in:

* Row
* Column

### Example

```css
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}
```

### Important Properties

```css
display: flex;

flex-direction: row;
flex-direction: column;

justify-content: center;
justify-content: space-between;
justify-content: space-around;
justify-content: space-evenly;

align-items: center;
align-items: flex-start;
align-items: flex-end;

gap: 20px;
```

### Main Axis and Cross Axis

When:

```css
flex-direction: row;
```

The main axis is horizontal.

```text
→ → → → →
```

When:

```css
flex-direction: column;
```

The main axis is vertical.

```text
↓
↓
↓
```

### Important Rule

```text
justify-content → Main Axis
align-items     → Cross Axis
```

---

# 1.4 CSS Grid

CSS Grid is mainly used for **two-dimensional layouts**.

It works with:

* Rows
* Columns

### Example

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
```

This creates three equal columns.

### Grid Layout

```text
┌────────┬────────┬────────┐
│ Box 1  │ Box 2  │ Box 3  │
├────────┼────────┼────────┤
│ Box 4  │ Box 5  │ Box 6  │
└────────┴────────┴────────┘
```

### Flexbox vs Grid

| Flexbox            | Grid                  |
| ------------------ | --------------------- |
| One-dimensional    | Two-dimensional       |
| Row OR column      | Rows AND columns      |
| Useful for navbars | Useful for dashboards |
| Smaller layouts    | Complex layouts       |

---

# 1.5 Responsive Design

Responsive design means a website should work properly on different screen sizes.

```text
Desktop
   ↓
Tablet
   ↓
Mobile
```

### Media Query

```css
.container {
    display: flex;
}

@media (max-width: 768px) {

    .container {
        flex-direction: column;
    }

}
```

### Common Responsive Units

```text
%
rem
em
vh
vw
px
```

Important concepts:

* Media queries
* Flexible layouts
* `max-width`
* `min-width`
* Flexbox
* Grid
* Responsive images

---

# 2. Modern JavaScript ES6+

React heavily uses modern JavaScript.

Important ES6+ concepts:

* `let`
* `const`
* Arrow Functions
* Template Literals
* Destructuring
* Spread Operator
* Rest Operator

---

# 2.1 let

`let` is used when a variable can be reassigned.

```javascript
let age = 25;

age = 26;
```

The value can change.

---

# 2.2 const

`const` is used when a variable should not be reassigned.

```javascript
const name = "Bikas";
```

This is not allowed:

```javascript
name = "Rahul";
```

However, objects and arrays declared using `const` can still be modified.

```javascript
const user = {
    name: "Bikas"
};

user.name = "Rahul";
```

---

# 2.3 Arrow Functions

Traditional function:

```javascript
function add(a, b) {
    return a + b;
}
```

Arrow function:

```javascript
const add = (a, b) => {
    return a + b;
};
```

Short version:

```javascript
const add = (a, b) => a + b;
```

Arrow functions are used frequently in:

* Array methods
* React components
* Event handlers
* Callbacks

---

# 2.4 Template Literals

Template literals use backticks.

```javascript
const name = "Bikas";

console.log(`Hello ${name}`);
```

Instead of:

```javascript
console.log("Hello " + name);
```

### Multiple Values

```javascript
const product = "iPhone";
const price = 50000;

console.log(`Product: ${product}, Price: ₹${price}`);
```

---

# 2.5 Destructuring

Destructuring allows us to extract values from arrays and objects.

## Object Destructuring

Without destructuring:

```javascript
const user = {
    name: "Bikas",
    age: 25
};

const name = user.name;
const age = user.age;
```

With destructuring:

```javascript
const { name, age } = user;
```

---

## Array Destructuring

```javascript
const numbers = [10, 20];

const [a, b] = numbers;

console.log(a);
console.log(b);
```

Output:

```text
10
20
```

### React Example

You will see this very often:

```javascript
const [count, setCount] = useState(0);
```

This is array destructuring.

---

# 2.6 Spread Operator

The spread operator is:

```javascript
...
```

It expands values.

## Array Example

```javascript
const numbers = [10, 20, 30];

const newNumbers = [...numbers, 40];

console.log(newNumbers);
```

Output:

```text
[10, 20, 30, 40]
```

## Object Example

```javascript
const user = {
    name: "Bikas",
    age: 25
};

const updatedUser = {
    ...user,
    age: 26
};
```

Result:

```javascript
{
    name: "Bikas",
    age: 26
}
```

Spread is very important in React because it is commonly used when creating updated arrays and objects.

---

# 2.7 Rest Operator

The rest operator also uses:

```javascript
...
```

But instead of expanding values, it **collects values**.

```javascript
function addNumbers(...numbers) {

    return numbers.reduce((sum, num) => {
        return sum + num;
    }, 0);

}

console.log(addNumbers(10, 20, 30));
```

Inside the function:

```javascript
numbers = [10, 20, 30]
```

### Spread vs Rest

| Spread               | Rest                      |
| -------------------- | ------------------------- |
| Expands values       | Collects values           |
| `[...array]`         | `(...values)`             |
| Used to copy/combine | Used to collect arguments |

---

# 3. Array Methods

Array methods are extremely important in React.

The important methods are:

```text
map()
filter()
reduce()
find()
findIndex()
forEach()
some()
every()
```

---

# 3.1 map()

`map()` creates a new array by transforming every element.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.map((num) => num * 2);

console.log(result);
```

Output:

```text
[20, 40, 60, 80]
```

### React Usage

```jsx
products.map((product) => (
    <h2>{product.title}</h2>
))
```

`map()` is extremely important for rendering lists in React.

---

# 3.2 filter()

`filter()` creates a new array containing elements that satisfy a condition.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.filter((num) => num > 20);

console.log(result);
```

Output:

```text
[30, 40]
```

### Object Example

```javascript
const products = [
    { name: "Phone", price: 50000 },
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1000 }
];

const expensiveProducts = products.filter(
    (product) => product.price > 50000
);
```

Result:

```javascript
[
    { name: "Laptop", price: 80000 }
]
```

---

# 3.3 find()

`find()` returns the first element that satisfies the condition.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.find((num) => num > 20);

console.log(result);
```

Output:

```text
30
```

Remember:

```text
find() → returns one element
```

If nothing is found:

```text
undefined
```

---

# 3.4 findIndex()

`findIndex()` returns the index of the first matching element.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.findIndex(
    (num) => num === 30
);

console.log(result);
```

Output:

```text
2
```

If no element is found:

```text
-1
```

Remember:

```text
find()       → element
findIndex()  → index
```

---

# 3.5 reduce()

`reduce()` combines all array elements into one final value.

```javascript
const numbers = [10, 20, 30, 40];

const total = numbers.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);
```

Output:

```text
100
```

### Product Example

```javascript
const products = [
    { name: "Phone", price: 50000 },
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1000 }
];

const totalPrice = products.reduce(
    (sum, product) => sum + product.price,
    0
);
```

Common uses:

* Calculate totals
* Count values
* Group data
* Find maximum/minimum
* Convert an array into an object

---

# 3.6 forEach()

`forEach()` executes a function for every element.

```javascript
const numbers = [10, 20, 30];

numbers.forEach((num) => {
    console.log(num);
});
```

Important:

```text
forEach() does not return a new array.
```

### map vs forEach

```text
map()     → creates a new array
forEach() → performs an operation
```

---

# 3.7 some()

`some()` checks whether at least one element satisfies a condition.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.some(
    (num) => num > 30
);

console.log(result);
```

Output:

```text
true
```

Think:

```text
some() → Is ANY element matching?
```

---

# 3.8 every()

`every()` checks whether all elements satisfy a condition.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.every(
    (num) => num % 2 === 0
);

console.log(result);
```

Output:

```text
true
```

Think:

```text
every() → Are ALL elements matching?
```

---

# 3.9 Array Methods Cheat Sheet

| Method        | Returns     | Purpose            |
| ------------- | ----------- | ------------------ |
| `map()`       | New Array   | Transform          |
| `filter()`    | New Array   | Select             |
| `find()`      | Element     | Find first match   |
| `findIndex()` | Number      | Find index         |
| `reduce()`    | Any value   | Combine            |
| `forEach()`   | `undefined` | Execute            |
| `some()`      | Boolean     | Check if any match |
| `every()`     | Boolean     | Check if all match |

### Easy Way to Remember

```text
map       → change
filter    → select
find      → find one
findIndex → find position
reduce    → combine
forEach   → perform action
some      → any?
every     → all?
```

---

# 4. JavaScript Objects

Objects store data in key-value pairs.

```javascript
const user = {
    name: "Bikas",
    age: 25,
    city: "Mumbai"
};
```

Access values:

```javascript
console.log(user.name);
```

or:

```javascript
console.log(user["name"]);
```

---

# 4.1 Nested Objects

Objects can contain other objects.

```javascript
const user = {
    name: "Bikas",

    address: {
        city: "Mumbai",
        pincode: 400001
    }
};
```

Access:

```javascript
console.log(user.address.city);
```

---

# 4.2 Object Methods

Objects can contain functions.

```javascript
const user = {

    name: "Bikas",

    greet() {
        console.log(`Hello ${this.name}`);
    }

};

user.greet();
```

---

# 5. JavaScript Classes

Classes provide a blueprint for creating objects.

```javascript
class User {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hello ${this.name}`);
    }

}

const user1 = new User("Bikas", 25);

user1.greet();
```

Important concepts:

* `class`
* `constructor`
* `this`
* Methods
* Objects
* Inheritance
* `extends`
* `super`

---

# 5.1 Inheritance

Inheritance allows one class to inherit properties and methods from another class.

```javascript
class Animal {

    eat() {
        console.log("Eating");
    }

}

class Dog extends Animal {

    bark() {
        console.log("Barking");
    }

}

const dog = new Dog();

dog.eat();
dog.bark();
```

---

# 6. JavaScript Modules

Modules allow us to divide JavaScript code into multiple files.

Example project:

```text
project/
│
├── index.html
├── app.js
├── math.js
└── user.js
```

---

# 6.1 Export

`math.js`

```javascript
export function add(a, b) {
    return a + b;
}
```

---

# 6.2 Import

`app.js`

```javascript
import { add } from "./math.js";

console.log(add(10, 20));
```

---

# 6.3 Default Export

```javascript
export default function greet() {
    console.log("Hello");
}
```

Import:

```javascript
import greet from "./greet.js";

greet();
```

---

# 6.4 Named Export

```javascript
export const name = "Bikas";

export function add(a, b) {
    return a + b;
}
```

Import:

```javascript
import { name, add } from "./user.js";
```

---

# 6.5 Why Modules Matter in React

React applications contain many files.

Example:

```text
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   └── Button.jsx
│
├── pages/
│   ├── Home.jsx
│   └── Login.jsx
│
└── App.jsx
```

Components are imported using modules.

```jsx
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
```

---

# 7. Async JavaScript

Async JavaScript is important for working with APIs and backend services.

Important concepts:

* Promises
* `async`
* `await`
* `fetch()`
* `try/catch`

---

# 7.1 Promise

A Promise represents the eventual result of an asynchronous operation.

A Promise has three states:

```text
Pending
   ↓
Fulfilled

OR

Pending
   ↓
Rejected
```

### Example

```javascript
const promise = new Promise((resolve, reject) => {

    const success = true;

    if (success) {
        resolve("Success");
    } else {
        reject("Something went wrong");
    }

});
```

Consume the Promise:

```javascript
promise
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });
```

---

# 7.2 async

The `async` keyword makes a function asynchronous.

```javascript
async function getData() {

    return "Data";

}
```

An async function always returns a Promise.

---

# 7.3 await

`await` waits for a Promise to settle.

```javascript
async function getData() {

    const result = await promise;

    console.log(result);

}
```

`await` can normally be used inside an `async` function.

---

# 7.4 fetch()

`fetch()` is used to make HTTP requests.

Example:

```javascript
const response = await fetch(
    "https://dummyjson.com/products"
);
```

The response can then be converted to JSON:

```javascript
const data = await response.json();
```

### Flow

```text
fetch()
   ↓
Promise<Response>
   ↓
response.json()
   ↓
Promise<Data>
   ↓
JavaScript Object / Array
```

---

# 7.5 try/catch

`try/catch` is used to handle errors.

```javascript
async function getData() {

    try {

        const response = await fetch(
            "https://dummyjson.com/products"
        );

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log("Error:", error);

    }

}
```

---

# 7.6 Checking HTTP Errors

`fetch()` does not automatically throw an error for every HTTP error such as `404` or `500`.

Use:

```javascript
if (!response.ok) {
    throw new Error("Failed to fetch data");
}
```

Complete example:

```javascript
async function getProducts() {

    try {

        const response = await fetch(
            "https://dummyjson.com/products"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log("Error:", error);

    }

}
```

---

# 8. API + DOM Project

A good practice project is fetching products from an API and displaying them in the DOM.

API:

```text
https://dummyjson.com/products
```

### Example

```javascript
let products = [];

async function getProducts() {

    try {

        const response = await fetch(
            "https://dummyjson.com/products"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        products = data.products;

        renderProducts();

    } catch (error) {

        console.log(error);

    }

}
```

---

# 8.1 Rendering Products

```javascript
function renderProducts() {

    document.body.innerHTML = products
        .map((product) => {

            return `
                <div>
                    <h2>${product.title}</h2>
                    <p>Price: ₹${product.price}</p>
                </div>
            `;

        })
        .join("");

}
```

Here we are using:

* `map()`
* Template literals
* Objects
* Object properties
* `join()`
* DOM
* `innerHTML`

---

# 8.2 Complete Flow

```text
API
 ↓
fetch()
 ↓
Response
 ↓
response.json()
 ↓
Products Array
 ↓
map()
 ↓
HTML Strings
 ↓
join("")
 ↓
innerHTML
 ↓
Browser
```

---

# 9. How These Concepts Connect to React

These JavaScript concepts are used heavily in React.

### Vanilla JavaScript

```javascript
products.map((product) => {
    return `
        <div>
            <h2>${product.title}</h2>
        </div>
    `;
});
```

### React

```jsx
products.map((product) => (
    <div>
        <h2>{product.title}</h2>
    </div>
));
```

The JavaScript logic is similar.

React provides a component-based way to manage and render the UI.

---

# 10. Complete Prerequisite Checklist

## HTML & CSS

* [ ] Semantic HTML
* [ ] Forms
* [ ] Flexbox
* [ ] Grid
* [ ] Responsive Design

## Modern JavaScript ES6+

* [ ] `let`
* [ ] `const`
* [ ] Arrow Functions
* [ ] Template Literals
* [ ] Destructuring
* [ ] Spread Operator
* [ ] Rest Operator

## Array Methods

* [ ] `map()`
* [ ] `filter()`
* [ ] `reduce()`
* [ ] `find()`
* [ ] `findIndex()`
* [ ] `forEach()`
* [ ] `some()`
* [ ] `every()`

## Objects & Modules

* [ ] Objects
* [ ] Nested Objects
* [ ] Object Methods
* [ ] Classes
* [ ] Inheritance
* [ ] `import`
* [ ] `export`
* [ ] ES Modules

## Async JavaScript

* [ ] Promises
* [ ] `async`
* [ ] `await`
* [ ] `fetch()`
* [ ] `response.json()`
* [ ] `try/catch`
* [ ] HTTP error handling

---

# 11. React Learning Path After Prerequisites

Once these prerequisites are comfortable, move to React in this order:

```text
JavaScript Prerequisites
        ↓
JSX
        ↓
Components
        ↓
Props
        ↓
Events
        ↓
State
        ↓
Conditional Rendering
        ↓
Rendering Lists
        ↓
Forms
        ↓
useState
        ↓
useEffect
        ↓
API Calls
        ↓
React Router
        ↓
Context API
        ↓
Custom Hooks
        ↓
React Projects
```

---

# 12. Final Goal

The goal is not to memorize every syntax.

The goal is to be comfortable with:

```text
HTML
  +
CSS
  +
JavaScript
  +
Array Methods
  +
Objects
  +
Modules
  +
Async JavaScript
       ↓
     React
```

If these fundamentals are strong, learning React becomes much easier because React itself is built around JavaScript concepts.
