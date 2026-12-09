const number = [10,20,30,40];

let iterate = number.map((ele)=>ele)

console.log(iterate)

let filtering = number.filter((num)=>num%3==0);

console.log(filtering);


const products = [
    { name: "Phone", price: 50000 },
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1000 }
];

let productFilter = products.filter((product)=>product.price>50000);

console.log(productFilter)

let find = number.find((num)=>num>20);

console.log(find);

let findIdx = number.findIndex((num)=>num==30);

console.log(findIdx);


let total = number.reduce((sum,num)=>{
    return sum+num;
},0)

console.log(total);

let some = number.some((num)=>num>30);

console.log(some)

let every = number.every((num)=>num%2==0);

console.log(every);