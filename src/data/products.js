import { productImage } from "./images";
const p = (id,name,category,price,desc,extra={}) => ({id,name,category,price,desc,image:productImage(id),specs:["Official warranty","Genuine product","Nationwide delivery"],...extra});
export const categories = [["laptops","Laptops"],["smartphones","Smartphones"],["tablets","Tablets"],["audio","Audio & Headphones"],["accessories","Accessories"]];
export const products = [
 p("aero-14","Aero 14 Laptop","laptops",1450000,"14-inch OLED, 16GB memory, all-day battery.",{badge:"New Arrival"}),
 p("forge-16","Forge 16 Pro","laptops",2380000,"Creator-grade power with a 16-inch display.",{badge:"Best Seller"}),
 p("pulse-x","Pulse X Phone","smartphones",890000,"Pro camera system and a 120Hz display.",{badge:"Best Seller"}),
 p("lite-5","Lite 5 Phone","smartphones",420000,"Everyday speed, two-day battery.",{}),
 p("slate-11","Slate 11 Tablet","tablets",640000,"Laptop-class tablet with stylus support.",{badge:"New Arrival"}),
 p("calm-anc","Calm ANC Headphones","audio",285000,"Adaptive noise cancelling, 40h playback.",{badge:"Best Seller"}),
 p("band-s","Band S Smartwatch","accessories",175000,"Health tracking and 7-day battery."),
 p("dock-7","Dock 7 Hub","accessories",68000,"Seven ports, one clean desk."),
];
