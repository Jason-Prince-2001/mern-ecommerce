const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/Product");

const products = [
  {
    name: "Nike Air Max",
    price: 5000,
    category: "Shoes",
    rating: 4.5,
    image: "/products/shoe.jpg",
    description: "Nike Air Max Shoes",
    stock: 20,
  },
  {
    name: "Apple Watch",
    price: 35000,
    category: "Watch",
    rating: 4.8,
    image: "/products/apple.jpg",
    description: "Apple Smart Watch",
    stock: 20,
  },
  {
    name: "iPhone 14",
    price: 80000,
    category: "Mobiles",
    rating: 4.9,
    image: "/products/iPhone.jpg",
    description: "Apple iPhone 14",
    stock: 20,
  },
  {
    name: "Samsung S23",
    price: 70000,
    category: "Mobiles",
    rating: 4.7,
    image: "/products/jas.jpg",
    description: "Samsung S23",
    stock: 20,
  },
  {
    name: "Adidas Runner",
    price: 6500,
    category: "Shoes",
    rating: 4.2,
    image: "/products/adidas.jpg",
    description: "Adidas Running Shoe",
    stock: 20,
  },
  {
    name: "Noise Smart Watch",
    price: 4000,
    category: "Watch",
    rating: 4.1,
    image: "/products/noise.jpg",
    description: "Noise Smart Watch",
    stock: 20,
  },
  {
    name: "HP Pavilion",
    price: 60000,
    category: "Laptops",
    rating: 4.4,
    image: "/products/hp.jpg",
    description: "HP Pavilion Laptop",
    stock: 20,
  },
  {
    name: "MacBook Air",
    price: 90000,
    category: "Laptops",
    rating: 4.9,
    image: "/products/mac.jpg",
    description: "MacBook Air",
    stock: 20,
  },
  {
    name: "Sony Headphones",
    price: 8000,
    category: "Gadgets",
    rating: 4.7,
    image: "/products/pre.jpg",
    description: "Sony Headphones",
    stock: 20,
  },
  {
    name: "Boat Earbuds",
    price: 2500,
    category: "Gadgets",
    rating: 4.2,
    image: "/products/boat.jpg",
    description: "Boat Earbuds",
    stock: 20,
  },
  {
    name: "Samsung Smart TV",
    price: 45000,
    category: "TV",
    rating: 4.6,
    image: "/products/stv.jpg",
    description: "Samsung Smart TV",
    stock: 20,
  },
  {
    name: "LG OLED TV",
    price: 50000,
    category: "TV",
    rating: 4.7,
    image: "/products/lg.jpg",
    description: "LG OLED TV",
    stock: 20,
  },
  {
    name: "Wildcraft Bag",
    price: 3000,
    category: "Bags",
    rating: 4.1,
    image: "/products/backpack.jpg",
    description: "Wildcraft Bag",
    stock: 20,
  },
  {
    name: "Nike Backpack",
    price: 3500,
    category: "Bags",
    rating: 4.3,
    image: "/products/nickbackpack.jpg",
    description: "Nike Backpack",
    stock: 20,
  },
  {
    name: "Dior Perfume",
    price: 7000,
    category: "Perfumes",
    rating: 4.9,
    image: "/products/dior.jpg",
    description: "Dior Perfume",
    stock: 20,
  },
  {
    name: "Channel Perfume",
    price: 6500,
    category: "Perfumes",
    rating: 4.8,
    image: "/products/coco.jpg",
    description: "Channel Perfume",
    stock: 20,
  },
  {
    name: "Puma Ultra Run",
    price: 5200,
    category: "Shoes",
    rating: 4.3,
    image: "/products/puma.jpg",
    description: "Puma Shoe",
    stock: 20,
  },
  {
    name: "Reebok Classic",
    price: 4800,
    category: "Shoes",
    rating: 4.1,
    image: "/products/reebok.jpg",
    description: "Reebok Classic",
    stock: 20,
  },
  {
    name: "OnePlus 11R",
    price: 45000,
    category: "Mobiles",
    rating: 4.6,
    image: "/products/oneplus.jpg",
    description: "OnePlus 11R",
    stock: 20,
  },
  {
    name: "Realme GT Neo",
    price: 30000,
    category: "Mobiles",
    rating: 4.2,
    image: "/products/gt.jpg",
    description: "Realme GT Neo",
    stock: 20,
  },
  {
    name: "Dell Inspiron",
    price: 65000,
    category: "Laptops",
    rating: 4.5,
    image: "/products/dell.jpg",
    description: "Dell Inspiron",
    stock: 20,
  },
  {
    name: "Asus VivoBook",
    price: 55000,
    category: "Laptops",
    rating: 4.3,
    image: "/products/asus.jpg",
    description: "Asus VivoBook",
    stock: 20,
  },
  {
    name: "JBL Tune Headphones",
    price: 4000,
    category: "Gadgets",
    rating: 4.4,
    image: "/products/jbl.jpg",
    description: "JBL Headphones",
    stock: 20,
  },
  {
    name: "Apple AirPods Pro",
    price: 20000,
    category: "Gadgets",
    rating: 4.8,
    image: "/products/airpods.jpg",
    description: "AirPods Pro",
    stock: 20,
  },
  {
    name: "Sony Bravia 4K",
    price: 60000,
    category: "TV",
    rating: 4.8,
    image: "/products/sony.jpg",
    description: "Sony Bravia",
    stock: 20,
  },
  {
    name: "American Tourister Bag",
    price: 4000,
    category: "Bags",
    rating: 4.2,
    image: "/products/america.jpg",
    description: "American Tourister Bag",
    stock: 20,
  },
];

const importData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    await Product.insertMany(products);

    console.log("26 Products Imported Successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();