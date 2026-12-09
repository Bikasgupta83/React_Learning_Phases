const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());



app.get("/api/products", async (req, res) => {
    try {
        const response = await fetch("https://dummyjson.com/products");

        if(!response.ok){
            throw new Error("Product not found");
        }

        const data = await response.json();

        res.json({
            message:"Send Success..",
            products:data.products
        })
    } catch (error) {
        throw new Error(error.message)
    }
});



app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});


