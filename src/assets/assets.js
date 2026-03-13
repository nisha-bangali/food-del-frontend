// menu list
import saladImage from "./salad.png";
import rollImage from "./roll_menu.png";
import pastaImage from "./pasta_menu.png"
import sandwichImage from "./sandwich.png"
import vegImage from "./veg_menu.png"
import noddlesImage from "./noddles_menu.png"
import desertImage from "./cake.png"


// food list
import food1 from "./food1.jpg"
import food2 from "./food2.jpg"
import food3 from "./food3.webp"
import food4 from "./food4.png"
import food5 from "./food5.jpg"
import food6 from "./food6.jpeg"
import food7 from "./food7.jpg"
import food8 from "./food8.jpg"
import food9 from "./food9.jpg"
import food10 from "./food10.webp"


const food_list = [
    {
        id: 1,
        title: "Healthy Salad",
        image: food1,
        price: "12.50",
        description: "Delicious food item 1",
        category: "Salad",
    },
   {
        id: 2,
        title: "Fruit Salad",
        image: food2,
        price: "12.50",
        description: "Delicious food item 2",
        category: "Salad",
    },
     {
        id: 3,
        title: "Veg Roll",
        image: food3,
        price: "10.50",
        description: "Delicious food item 3",
        category: "Roll",
    },
     {
        id: 4,
        title: "Paneer Roll",
        image: food4,
        price: "15.50",
        description: "Delicious food item 4",
        category: "Roll",
    },
     {
        id: 5,
        title: "veg pasta",
        image: food5,
        price: "12.50",
        description: "Delicious food item 5",
        category: "Pasta",
    },
     {
        id: 6,
        title: "White Sauce Pasta",
        image: food6,
        price: "12.50",
        description: "Delicious food item 6",
        category: "Pasta",
    },
     {
        id: 7,
        title: "Noddles",
        image: food7,
        price: "12.50",
        description: "Delicious food item 7",
        category: "Noodles",
    },
     {
        id: 8,
        title: "Chocolate Cake",
        image: food8,
        price: "12.50",
        description: "Delicious food item 8",
        category: "Desert",
    },
     {
        id: 9,
        title: "Paneer masala",
        image: food9,
        price: "12.50",
        description: "Delicious food item 9",
        category: "VegFood",
    },
     {
        id: 10,
        title: "Sandwich",
        image: food10,
        price: "12.50",
        description: "Delicious food item 10",
        category: "Sandwich",
    },
]

const menu_list = [
    {
        name: "Salad",
        image: saladImage,
    },
    {
        name: "Roll",
        image: rollImage,
    },
    {
        name: "Pasta",
        image: pastaImage,
    },
    {
        name: "Sandwich",
        image: sandwichImage,
    },
    {
        name: "VegFood",
        image: vegImage,
    },
    {
        name: "Noodles",
        image: noddlesImage,
    },
    {
        name: "Desert",
        image: desertImage,
    },
]

const assets = {
    
}

export {assets,food_list, menu_list};