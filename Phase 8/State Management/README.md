# State Management

### 1.1 What is State Management?
    State management is the process of storing, updating, and sharing data across components in a React application.
    
    For example, imagine you're building an e-commerce application.

    You have:
    - Navbar – displays the cart count.
    - ProductList – displays products.
    - ProductCard – adds products to the cart.
    - CartPage – displays all cart items.
    - Checkout – calculates the total price.
    All these components may need access to the same cart data.

    Instead of maintaining separate copies of cart data in every component, we manage the state in a common place and share it wherever required.

    Example without global state:

``` Code
    function App() {
    const [cart, setCart] = useState([]);

        return (
            <>
            <Navbar cart={cart} />
            <ProductList cart={cart} setCart={setCart} />
            <CartPage cart={cart} />
            </>
        );
    }
```
    As the application grows, passing props through multiple components becomes difficult.
    This problem is called Prop Drilling.


### 1.2 Local State vs Context API vs External State
