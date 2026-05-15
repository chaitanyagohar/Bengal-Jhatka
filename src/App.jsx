import { useState, useRef, useEffect } from "react";

const CATEGORIES = [
  { id: "raw-chicken", label: "Raw Chicken", icon: "🐔" },
  { id: "raw-mutton", label: "Raw Mutton", icon: "🥩" },
  { id: "seekh-kabab", label: "Seekh Kabab", icon: "🍢" },
  { id: "non-veg-snacks", label: "Snacks & Tikka", icon: "🍗" },
  { id: "gravy", label: "Gravy Items", icon: "🍲" },
  { id: "gym-protein", label: "Gym Protein", icon: "💪" },
  { id: "marinated", label: "Marinated", icon: "🌿" },
  { id: "cold-cuts", label: "Cold Cuts", icon: "🥓" },
];

const PRODUCTS = {
  "raw-chicken": [
    {
      id: 1,
      name: "Boiler Chicken",
      weight: "~900g",
      price: 240,
      img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=1200&auto=format&fit=crop",
      tag: "Best Seller",
      desc: "Farm fresh whole broiler chicken, cleaned & dressed"
    },
    {
      id: 2,
      name: "Chicken Big",
      weight: "~1.1kg",
      price: 280,
      img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=1200&auto=format&fit=crop",
      tag: "Large Pack",
      desc: "Premium large broiler chicken, ideal for parties"
    },
    {
      id: 3,
      name: "Chicken Boneless Thighs",
      weight: "500g",
      price: 420,
      img: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?q=80&w=1200&auto=format&fit=crop",
      tag: "Tender Cut",
      desc: "Juicy boneless thigh pieces, perfect for curries"
    },
    {
      id: 4,
      name: "Chicken Boneless Breast",
      weight: "500g",
      price: 400,
      img: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?q=80&w=1200&auto=format&fit=crop",
      tag: "Lean Protein",
      desc: "Premium skinless boneless chicken breast"
    },
    {
      id: 5,
      name: "Chicken Tangdi",
      weight: "4 pcs",
      price: 400,
      img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1200&auto=format&fit=crop",
      tag: "",
      desc: "Fresh chicken legs, great for tandoor or curry"
    },
    {
      id: 6,
      name: "Chicken Wings",
      weight: "500g",
      price: 320,
      img: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=1200&auto=format&fit=crop",
      tag: "Fan Fav",
      desc: "Meaty wings perfect for grilling and frying"
    },
    {
      id: 7,
      name: "Chicken Full Legs",
      weight: "2 pcs",
      price: 400,
      img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1200&auto=format&fit=crop",
      tag: "",
      desc: "Whole leg quarters, skin-on for maximum flavour"
    },
    {
      id: 8,
      name: "Chicken Liver (Kaleji)",
      weight: "250g",
      price: 200,
      img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1200&auto=format&fit=crop",
      tag: "High Iron",
      desc: "Fresh chicken liver, rich in nutrients"
    },
    {
      id: 9,
      name: "Chicken Mince (Keema)",
      weight: "500g",
      price: 400,
      img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop",
      tag: "",
      desc: "Freshly minced chicken, versatile & delicious"
    },
  ],

 "raw-mutton": [
  {
    id: 10,
    name: "Mutton Assorted",
    weight: "500g",
    price: 780,
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    tag: "Best Seller",
    desc: "Mixed cuts — perfect for curry & biryani"
  },
  {
    id: 11,
    name: "Mutton Chops",
    weight: "500g",
    price: 880,
    img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1200&auto=format&fit=crop",
    tag: "Premium",
    desc: "Tender chops from the rib section"
  },
  {
    id: 12,
    name: "Mutton Boneless",
    weight: "500g",
    price: 900,
    img: "https://images.unsplash.com/photo-1615937691194-97dbd3f3dc29?q=80&w=1200&auto=format&fit=crop",
    tag: "No Bone",
    desc: "100% boneless mutton, clean & ready to cook"
  },
  {
    id: 13,
    name: "Gurde Kapoora",
    weight: "250g",
    price: 780,
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    tag: "Delicacy",
    desc: "Fresh mutton kidneys & testicles — a rich delicacy"
  },
  {
    id: 14,
    name: "Mutton Liver (Kaleji)",
    weight: "250g",
    price: 780,
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1200&auto=format&fit=crop",
    tag: "High Iron",
    desc: "Nutrient-rich fresh mutton liver"
  },
  {
    id: 15,
    name: "Brain (Magaz)",
    weight: "2 pcs",
    price: 140,
    img: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1200&auto=format&fit=crop",
    tag: "Rare Cut",
    desc: "Fresh mutton brain — a gourmet delicacy"
  },
  {
    id: 16,
    name: "Paya (Kharode)",
    weight: "4 pcs",
    price: 100,
    img: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
    tag: "Collagen Rich",
    desc: "Slow-cooked paya, perfect for winter soup"
  },
  {
    id: 17,
    name: "Mutton Mince (Keema)",
    weight: "500g",
    price: 780,
    img: "https://images.unsplash.com/photo-1529692236671-f1de0f8e2f2c?q=80&w=1200&auto=format&fit=crop",
    tag: "",
    desc: "Freshly minced mutton for kebabs and kofta"
  },
],
"seekh-kabab": [
  {
    id: 18,
    name: "Chicken Seekh Kabab",
    weight: "500g / 8 pcs",
    price: 420,
    img: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?q=80&w=1200&auto=format&fit=crop",
    tag: "Bestseller",
    desc: "Juicy minced chicken on skewers with aromatic spices"
  },
  {
    id: 19,
    name: "Chicken Khas Kabab",
    weight: "500g / 8 pcs",
    price: 520,
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop",
    tag: "Chef's Special",
    desc: "Special house recipe seekh with secret masala blend"
  },
  {
    id: 20,
    name: "Chicken Onion Kabab",
    weight: "500g / 8 pcs",
    price: 520,
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop",
    tag: "",
    desc: "Minced chicken with caramelised onion & green chilli"
  },
  {
    id: 21,
    name: "Chicken Tandoori Kabab",
    weight: "500g / 8 pcs",
    price: 520,
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    tag: "Tandoor Ready",
    desc: "Marinated seekh kabab perfect for tandoor & grill"
  },
  {
    id: 22,
    name: "Chicken Malai Kabab",
    weight: "500g / 8 pcs",
    price: 560,
    img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=1200&auto=format&fit=crop",
    tag: "Creamy",
    desc: "Cream and cheese blended chicken seekh — ultra soft"
  },
  {
    id: 23,
    name: "Mutton Seekh Kabab",
    weight: "500g / 8 pcs",
    price: 650,
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    tag: "Premium",
    desc: "Spiced minced mutton seekh with a smoky finish"
  },
],

"non-veg-snacks": [
  {
    id: 24,
    name: "Papper Chicken",
    weight: "500g",
    price: 520,
    img: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?q=80&w=1200&auto=format&fit=crop",
    tag: "Spicy",
    desc: "Crispy fried chicken loaded with black pepper"
  },
  {
    id: 25,
    name: "Lemon Chicken",
    weight: "500g",
    price: 520,
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200&auto=format&fit=crop",
    tag: "Tangy",
    desc: "Zesty lemon-marinated chicken pieces, light & flavourful"
  },
  {
    id: 26,
    name: "Chicken Manchurian",
    weight: "500g",
    price: 520,
    img: "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?q=80&w=1200&auto=format&fit=crop",
    tag: "Indo-Chinese",
    desc: "Crispy chicken in a tangy manchurian sauce"
  },
  {
    id: 27,
    name: "Chilly Chicken",
    weight: "500g",
    price: 520,
    img: "https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=1200&auto=format&fit=crop",
    tag: "Hot!",
    desc: "Spicy green chilli chicken, a crowd favourite"
  },
  {
    id: 28,
    name: "Chicken 65",
    weight: "500g",
    price: 520,
    img: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?q=80&w=1200&auto=format&fit=crop",
    tag: "Classic",
    desc: "South Indian style deep fried chicken, super crispy"
  },
  {
    id: 29,
    name: "Chicken Pakora (Masala)",
    weight: "500g",
    price: 560,
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop",
    tag: "Snack",
    desc: "Spiced battered chicken, perfect with green chutney"
  },
  {
    id: 30,
    name: "Chicken Lollipop",
    weight: "8 pcs",
    price: 520,
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1200&auto=format&fit=crop",
    tag: "Party Hit",
    desc: "Frenched chicken winglets, crispy & fun to eat"
  },
  {
    id: 31,
    name: "Chicken Drumstick",
    weight: "4 pcs",
    price: 520,
    img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1200&auto=format&fit=crop",
    tag: "",
    desc: "Marinated drumsticks, ready to fry or bake"
  },
  {
    id: 32,
    name: "Chicken Malai Tikka",
    weight: "500g",
    price: 560,
    img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=1200&auto=format&fit=crop",
    tag: "Creamy",
    desc: "Tender chicken in cream cheese marinade"
  },
  {
    id: 33,
    name: "Chicken Tandoori Tikka",
    weight: "500g",
    price: 560,
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    tag: "Tandoor",
    desc: "Classic red tandoori marinated chicken tikka"
  },
  {
    id: 34,
    name: "Chicken Hariyali Tikka",
    weight: "500g",
    price: 560,
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop",
    tag: "Green",
    desc: "Mint & coriander marinated green chicken tikka"
  },
  {
    id: 35,
    name: "Chicken Garlic Tikka",
    weight: "500g",
    price: 560,
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop",
    tag: "Garlicky",
    desc: "Bold garlic forward tikka for real garlic lovers"
  },
  {
    id: 36,
    name: "Chicken Sausage",
    weight: "6 pcs",
    price: 600,
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    tag: "",
    desc: "Chicken sausages, great for breakfast & BBQ"
  },
  {
    id: 37,
    name: "Chicken Kofta",
    weight: "12 pcs",
    price: 600,
    img: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?q=80&w=1200&auto=format&fit=crop",
    tag: "",
    desc: "Soft minced chicken balls, ideal for curry"
  },
  {
    id: 38,
    name: "Mutton Kofta",
    weight: "12 pcs",
    price: 650,
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    tag: "Premium",
    desc: "Spiced minced mutton balls — rich & flavourful"
  },
  {
    id: 39,
    name: "Chicken Shami Kabab",
    weight: "8 pcs",
    price: 600,
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    tag: "",
    desc: "Soft pattied kababs with lentil and spice blend"
  },
  {
    id: 40,
    name: "Mutton Shami Kabab",
    weight: "8 pcs",
    price: 650,
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    tag: "Premium",
    desc: "Classic mutton shami — silky & melt-in-mouth"
  },
  {
    id: 41,
    name: "Chicken Nuggets",
    weight: "12 pcs",
    price: 560,
    img: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=1200&auto=format&fit=crop",
    tag: "Kids Fav",
    desc: "Crispy golden chicken nuggets, loved by all ages"
  },
  {
    id: 42,
    name: "Chicken Popcorn",
    weight: "500g",
    price: 560,
    img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1200&auto=format&fit=crop",
    tag: "Snack",
    desc: "Bite-sized crunchy chicken pieces with seasoning"
  },
  {
    id: 43,
    name: "Chicken Burger Patty",
    weight: "4 pcs",
    price: 560,
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    tag: "Grill Ready",
    desc: "Juicy chicken patties for your perfect burger"
  },
  {
    id: 44,
    name: "Chicken Cutlet",
    weight: "6 pcs",
    price: 560,
    img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1200&auto=format&fit=crop",
    tag: "",
    desc: "Crispy chicken cutlets, great with ketchup"
  },
],

 "gravy": [
  {
    id: 45,
    name: "Rara Chicken",
    weight: "500g",
    price: 600,
    img: "https://images.unsplash.com/photo-1603893662172-99ed0cea2a08?q=80&w=1200&auto=format&fit=crop",
    tag: "Chef's Special",
    desc: "Classic rara curry with whole spices & rich gravy"
  },
  {
    id: 46,
    name: "Tawa Chicken",
    weight: "500g",
    price: 600,
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop",
    tag: "Smoky",
    desc: "Street-style tawa cooked chicken with bold flavours"
  },
  {
    id: 47,
    name: "Chicken Malai Korma",
    weight: "500g",
    price: 600,
    img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=1200&auto=format&fit=crop",
    tag: "Creamy",
    desc: "Rich cream-based korma with cashew and rose water"
  },
  {
    id: 48,
    name: "Chicken Masala",
    weight: "500g",
    price: 600,
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop",
    tag: "Classic",
    desc: "Home-style spiced chicken masala curry"
  },
  {
    id: 49,
    name: "Sarabi Di Tikka",
    weight: "500g",
    price: 600,
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    tag: "Punjabi",
    desc: "Authentic Punjabi tikka masala with smoky undertones"
  },
],

 "gym-protein": [
  {
    id: 50,
    name: "Smoked Breast",
    weight: "250g",
    price: 560,
    img: "https://images.unsplash.com/photo-1603039825397-8c8c3a95e6f8?q=80&w=1200&auto=format&fit=crop",
    tag: "High Protein",
    desc: "Cold-smoked skinless chicken breast, low fat & flavourful"
  },
  {
    id: 51,
    name: "Herb Breast",
    weight: "250g",
    price: 560,
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    tag: "Clean Eating",
    desc: "Herb-infused chicken breast, seasoned & ready to grill"
  },
  {
    id: 52,
    name: "Tandoori Breast",
    weight: "250g",
    price: 560,
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    tag: "Zero Maida",
    desc: "Tandoori spiced chicken breast, zero oil marinade"
  },
  {
    id: 53,
    name: "Mexican Breast",
    weight: "250g",
    price: 560,
    img: "https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=1200&auto=format&fit=crop",
    tag: "Spicy",
    desc: "Mexican chilli-lime marinated chicken breast"
  },
],

"marinated": [
  {
    id: 54,
    name: "Marinated Tangri",
    weight: "4 pcs",
    price: 440,
    img: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?q=80&w=1200&auto=format&fit=crop",
    tag: "Ready to Cook",
    desc: "Chicken legs marinated in our classic spice blend"
  },
  {
    id: 55,
    name: "Marinated Wings",
    weight: "500g",
    price: 440,
    img: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=1200&auto=format&fit=crop",
    tag: "Grill Ready",
    desc: "Crispy wings marinated and ready to toss on the grill"
  },
  {
    id: 56,
    name: "Marinated Tikka (Breast)",
    weight: "250g",
    price: 440,
    img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=1200&auto=format&fit=crop",
    tag: "Clean",
    desc: "Boneless breast cubes in aromatic tikka marinade"
  },
  {
    id: 57,
    name: "Marinated Tikka (Thigh)",
    weight: "250g",
    price: 520,
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop",
    tag: "Juicy",
    desc: "Thigh cubes marinated for extra tenderness and flavour"
  },
  {
    id: 58,
    name: "Marinated Fish (Surmai)",
    weight: "500g",
    price: 620,
    img: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?q=80&w=1200&auto=format&fit=crop",
    tag: "Premium Fish",
    desc: "King fish (Surmai) steaks in fresh citrus marinade"
  },
  {
    id: 59,
    name: "Marinated Fish (Bassa)",
    weight: "500g",
    price: 520,
    img: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?q=80&w=1200&auto=format&fit=crop",
    tag: "Mild",
    desc: "Bassa fillets marinated with herbs and lemon"
  },
  {
    id: 60,
    name: "Marinated Fish Orly (Sole)",
    weight: "500g",
    price: 580,
    img: "https://images.unsplash.com/photo-1579631542720-3a87824fff86?q=80&w=1200&auto=format&fit=crop",
    tag: "Batter Ready",
    desc: "Sole fillets dipped in seasoned batter for orly fry"
  },
],
 "cold-cuts": [
  {
    id: 61,
    name: "Chicken Plain Salami",
    weight: "200g",
    price: 480,
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1200&auto=format&fit=crop",
    tag: "Mild",
    desc: "Classic mild chicken salami, perfect for sandwiches"
  },
  {
    id: 62,
    name: "Chicken Cocktail Salami",
    weight: "200g",
    price: 480,
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    tag: "Party Pack",
    desc: "Mini cocktail-style chicken salami bites"
  },
  {
    id: 63,
    name: "Chicken Masala Salami",
    weight: "200g",
    price: 480,
    img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1200&auto=format&fit=crop",
    tag: "Spiced",
    desc: "Desi spiced salami with aromatic whole masala"
  },
  {
    id: 64,
    name: "Chicken Italian Salami",
    weight: "200g",
    price: 480,
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    tag: "Italian Style",
    desc: "European-style Italian chicken salami"
  },
  {
    id: 65,
    name: "Chicken Cheese Salami",
    weight: "200g",
    price: 480,
    img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=1200&auto=format&fit=crop",
    tag: "Cheesy",
    desc: "Chicken salami stuffed with cheese pockets"
  },
],
};

const OFFERS = [
  { id: 1, title: "Fresh Delivery", subtitle: "Order by 10 PM, get it by 7 AM", icon: "⚡", color: "#C41E3A" },
  { id: 2, title: "10% Off First Order", subtitle: "Use code: BENGAL10", icon: "🎁", color: "#2D6A4F" },
  { id: 3, title: "Free Delivery", subtitle: "On orders above ₹799", icon: "🚴", color: "#E76F51" },
  { id: 4, title: "100% Fresh Guarantee", subtitle: "Or your money back", icon: "✅", color: "#8338EC" },
];

function ProductCard({ product, onAdd, cartQty, onInc, onDec }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 16,
      boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
      overflow: "hidden",
      minWidth: 200,
      maxWidth: 200,
      display: "flex",
      flexDirection: "column",
      transition: "box-shadow 0.2s, transform 0.2s",
      cursor: "pointer",
      flexShrink: 0,
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 32px rgba(196,30,58,0.18)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{
        background: "linear-gradient(135deg, #fff5f5 0%, #ffe8e8 100%)",
        height: 130,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: 0,
        position: "relative",
      }}>
        <img
  src={product.img}
  alt={product.name}
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }}
/>
        {product.tag && (
          <span style={{
            position: "absolute", top: 10, left: 10,
            background: "#C41E3A", color: "#fff",
            fontSize: 9, fontWeight: 700, letterSpacing: 0.5,
            padding: "3px 8px", borderRadius: 20, textTransform: "uppercase",
          }}>{product.tag}</span>
        )}
      </div>
      <div style={{ padding: "12px 14px 14px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.3, marginBottom: 4, fontFamily: "'Playfair Display', serif" }}>{product.name}</div>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>{product.weight}</div>
        <div style={{ fontSize: 10.5, color: "#666", lineHeight: 1.4, flex: 1, marginBottom: 10 }}>{product.desc}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 800, fontSize: 16, color: "#1a1a1a" }}>₹{product.price}</span>
          {cartQty === 0 ? (
            <button onClick={() => onAdd(product)} style={{
              background: "#C41E3A", color: "#fff",
              border: "none", borderRadius: 8, padding: "7px 16px",
              fontSize: 12, fontWeight: 700, cursor: "pointer",
              letterSpacing: 0.3,
            }}>+ ADD</button>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#C41E3A", borderRadius: 8, padding: "4px 8px" }}>
              <button onClick={() => onDec(product.id)} style={{ background: "none", border: "none", color: "#fff", fontSize: 16, cursor: "pointer", fontWeight: 700, lineHeight: 1 }}>−</button>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 14, minWidth: 16, textAlign: "center" }}>{cartQty}</span>
              <button onClick={() => onInc(product.id)} style={{ background: "none", border: "none", color: "#fff", fontSize: 16, cursor: "pointer", fontWeight: 700, lineHeight: 1 }}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductSlider({ products, cart, onAdd, onInc, onDec }) {
  const ref = useRef();
  const scroll = (dir) => ref.current.scrollBy({ left: dir * 220, behavior: "smooth" });

  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => scroll(-1)} style={{
        position: "absolute", left: -18, top: "50%", transform: "translateY(-50%)",
        zIndex: 10, background: "#fff", border: "2px solid #eee", borderRadius: "50%",
        width: 36, height: 36, cursor: "pointer", fontSize: 16, display: "flex",
        alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
      }}>‹</button>
      <div ref={ref} style={{
        display: "flex", gap: 16, overflowX: "auto", padding: "8px 4px 16px",
        scrollbarWidth: "none", msOverflowStyle: "none",
      }}>
        {products.map(p => (
          <ProductCard
            key={p.id} product={p}
            cartQty={cart[p.id] || 0}
            onAdd={onAdd} onInc={onInc} onDec={onDec}
          />
        ))}
      </div>
      <button onClick={() => scroll(1)} style={{
        position: "absolute", right: -18, top: "50%", transform: "translateY(-50%)",
        zIndex: 10, background: "#fff", border: "2px solid #eee", borderRadius: "50%",
        width: 36, height: 36, cursor: "pointer", fontSize: 16, display: "flex",
        alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
      }}>›</button>
    </div>
  );
}

function CartDrawer({ cart, products, onClose, onInc, onDec, onCheckout }) {
  const allProducts = Object.values(products).flat();
  const cartItems = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const p = allProducts.find(x => x.id === parseInt(id));
      return p ? { ...p, qty } : null;
    }).filter(Boolean);

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= 799 ? 0 : 49;
  const total = subtotal + delivery;

  return (
    <>
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200,
      }} />
      <div style={{
        position: "fixed", right: 0, top: 0, bottom: 0, width: "min(420px, 100vw)",
        background: "#fff", zIndex: 201, display: "flex", flexDirection: "column",
        boxShadow: "-8px 0 40px rgba(0,0,0,0.2)",
      }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0f0f0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#1a1a1a" }}>Your Cart</div>
            <div style={{ fontSize: 13, color: "#888" }}>{cartItems.length} item{cartItems.length !== 1 ? "s" : ""}</div>
          </div>
          <button onClick={onClose} style={{ background: "#f5f5f5", border: "none", borderRadius: "50%", width: 36, height: 36, fontSize: 18, cursor: "pointer", color: "#666" }}>×</button>
        </div>

        {cartItems.length === 0 ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, color: "#aaa" }}>
            <div style={{ fontSize: 64 }}>🛒</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#666" }}>Your cart is empty</div>
            <div style={{ fontSize: 13 }}>Add some fresh meat!</div>
            <button onClick={onClose} style={{
              background: "#C41E3A", color: "#fff", border: "none",
              borderRadius: 10, padding: "12px 28px", fontWeight: 700, cursor: "pointer", fontSize: 14,
            }}>Browse Menu</button>
          </div>
        ) : (
          <>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
              {subtotal < 799 && (
                <div style={{ background: "#fff8e1", borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: "#7a5c00", display: "flex", alignItems: "center", gap: 8 }}>
                  🚴 Add <strong> ₹{799 - subtotal} more</strong> for free delivery!
                </div>
              )}
              {cartItems.map(item => (
                <div key={item.id} style={{
                  display: "flex", alignItems: "center", gap: 14, paddingBottom: 16,
                  marginBottom: 16, borderBottom: "1px solid #f5f5f5",
                }}>
                  <div style={{
                    width: 56, height: 56, background: "linear-gradient(135deg, #fff5f5, #ffe8e8)",
                    borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0,
                  }}>
  <img
    src={item.img}
    alt={item.name}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: 12,
    }}
  />
</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a1a" }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: "#888" }}>{item.weight}</div>
                    <div style={{ fontWeight: 800, fontSize: 14, color: "#C41E3A", marginTop: 2 }}>₹{item.price * item.qty}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#C41E3A", borderRadius: 8, padding: "4px 10px" }}>
                    <button onClick={() => onDec(item.id)} style={{ background: "none", border: "none", color: "#fff", fontSize: 16, cursor: "pointer", fontWeight: 700 }}>−</button>
                    <span style={{ color: "#fff", fontWeight: 700, fontSize: 14, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => onInc(item.id)} style={{ background: "none", border: "none", color: "#fff", fontSize: 16, cursor: "pointer", fontWeight: 700 }}>+</button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: "16px 24px", borderTop: "1px solid #f0f0f0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#666", marginBottom: 8 }}>
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#666", marginBottom: 12 }}>
                <span>Delivery</span>
                <span style={{ color: delivery === 0 ? "#2D6A4F" : undefined }}>{delivery === 0 ? "FREE 🎉" : `₹${delivery}`}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 17, color: "#1a1a1a", borderTop: "1px solid #eee", paddingTop: 12, marginBottom: 16 }}>
                <span>Total</span><span>₹{total}</span>
              </div>
              <button onClick={onCheckout} style={{
                width: "100%", background: "linear-gradient(135deg, #C41E3A, #8B0000)",
                color: "#fff", border: "none", borderRadius: 12, padding: "16px",
                fontWeight: 800, fontSize: 16, cursor: "pointer", letterSpacing: 0.5,
              }}>Proceed to Checkout →</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function CheckoutModal({ cart, products, onClose, onSuccess }) {
  const allProducts = Object.values(products).flat();
  const cartItems = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const p = allProducts.find(x => x.id === parseInt(id));
      return p ? { ...p, qty } : null;
    }).filter(Boolean);
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= 799 ? 0 : 49;
  const total = subtotal + delivery;

  const [form, setForm] = useState({ name: "", phone: "", address: "", pincode: "", slot: "7AM-9AM" });
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter valid 10-digit number";
    if (!form.address.trim()) e.address = "Address is required";
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = "Enter valid 6-digit pincode";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const slots = ["7AM–9AM", "9AM–11AM", "11AM–1PM", "5PM–7PM", "7PM–9PM"];

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 300 }} />
      <div style={{
        position: "fixed", inset: 0, margin: "auto",
        width: "min(560px, 96vw)", height: "fit-content", maxHeight: "90vh",
        background: "#fff", borderRadius: 20, zIndex: 301, overflowY: "auto",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column",
      }}>
        <div style={{ padding: "24px 28px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700 }}>
            {step === 1 ? "Delivery Details" : step === 2 ? "Order Summary" : "Order Placed! 🎉"}
          </div>
          <button onClick={onClose} style={{ background: "#f5f5f5", border: "none", borderRadius: "50%", width: 36, height: 36, fontSize: 20, cursor: "pointer" }}>×</button>
        </div>

        <div style={{ padding: "20px 28px 28px" }}>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { key: "name", label: "Full Name", placeholder: "e.g. Rahul Sharma", type: "text" },
                { key: "phone", label: "Phone Number", placeholder: "10-digit mobile number", type: "tel" },
                { key: "address", label: "Delivery Address", placeholder: "Flat, Building, Street, Area", type: "text" },
                { key: "pincode", label: "Pincode", placeholder: "6-digit pincode", type: "text" },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key]}
                    onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                    style={{
                      width: "100%", padding: "12px 14px", border: `1.5px solid ${errors[field.key] ? "#C41E3A" : "#e0e0e0"}`,
                      borderRadius: 10, fontSize: 14, outline: "none", boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                  />
                  {errors[field.key] && <div style={{ color: "#C41E3A", fontSize: 11, marginTop: 4 }}>{errors[field.key]}</div>}
                </div>
              ))}
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: "#555", display: "block", marginBottom: 8 }}>Preferred Delivery Slot</label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {slots.map(s => (
                    <button key={s} onClick={() => setForm(f => ({ ...f, slot: s }))} style={{
                      padding: "8px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
                      border: `2px solid ${form.slot === s ? "#C41E3A" : "#e0e0e0"}`,
                      background: form.slot === s ? "#fff5f5" : "#fff", color: form.slot === s ? "#C41E3A" : "#666",
                    }}>{s}</button>
                  ))}
                </div>
              </div>
              <button onClick={() => validate() && setStep(2)} style={{
                background: "linear-gradient(135deg, #C41E3A, #8B0000)",
                color: "#fff", border: "none", borderRadius: 12, padding: "16px",
                fontWeight: 800, fontSize: 15, cursor: "pointer", marginTop: 8,
              }}>Review Order →</button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ background: "#f9f9f9", borderRadius: 12, padding: 16, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#333", marginBottom: 10 }}>📦 Delivering to</div>
                <div style={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}>
                  <strong>{form.name}</strong><br />{form.address}, {form.pincode}<br />
                  📱 {form.phone}<br />🕐 Slot: <strong>{form.slot}</strong>
                </div>
              </div>
              <div style={{ marginBottom: 16 }}>
                {cartItems.map(item => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#444", padding: "6px 0", borderBottom: "1px solid #f0f0f0" }}>
                    <span>{item.name} × {item.qty}</span>
                    <span style={{ fontWeight: 700 }}>₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: "#f9f9f9", borderRadius: 10, padding: 14, marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#666", marginBottom: 6 }}>
                  <span>Subtotal</span><span>₹{subtotal}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#666", marginBottom: 8 }}>
                  <span>Delivery</span><span style={{ color: delivery === 0 ? "#2D6A4F" : undefined }}>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 17, color: "#1a1a1a", borderTop: "1px solid #e0e0e0", paddingTop: 10 }}>
                  <span>Total</span><span style={{ color: "#C41E3A" }}>₹{total}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => setStep(1)} style={{
                  flex: 1, background: "#f5f5f5", color: "#666", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, cursor: "pointer", fontSize: 14,
                }}>← Back</button>
                <button onClick={() => { setStep(3); onSuccess(); }} style={{
                  flex: 2, background: "linear-gradient(135deg, #C41E3A, #8B0000)",
                  color: "#fff", border: "none", borderRadius: 12, padding: "14px",
                  fontWeight: 800, fontSize: 15, cursor: "pointer",
                }}>Place Order • ₹{total}</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Order Confirmed!</div>
              <div style={{ color: "#666", fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
                Thank you, <strong>{form.name}</strong>!<br />
                Your fresh meat will arrive in the <strong>{form.slot}</strong> slot.<br />
                We'll send a confirmation on <strong>{form.phone}</strong>.
              </div>
              <div style={{ background: "#f0fff4", borderRadius: 12, padding: 16, marginBottom: 24, fontSize: 13, color: "#2D6A4F" }}>
                🔖 Order ID: <strong>BJM{Date.now().toString().slice(-6)}</strong>
              </div>
              <button onClick={onClose} style={{
                background: "linear-gradient(135deg, #C41E3A, #8B0000)",
                color: "#fff", border: "none", borderRadius: 12, padding: "14px 40px",
                fontWeight: 800, fontSize: 15, cursor: "pointer",
              }}>Continue Shopping</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function App() {
  const [cart, setCart] = useState({});
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [activeCategory, setActiveCategory] = useState("raw-chicken");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);
  const categoryRefs = useRef({});

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((s, [id, qty]) => {
    const p = Object.values(PRODUCTS).flat().find(x => x.id === parseInt(id));
    return s + (p ? p.price * qty : 0);
  }, 0);

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const addToCart = (product) => {
    setCart(c => ({ ...c, [product.id]: (c[product.id] || 0) + 1 }));
    showToastMsg(`${product.name} added to cart!`);
  };

  const incItem = (id) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const decItem = (id) => setCart(c => {
    const next = { ...c, [id]: (c[id] || 1) - 1 };
    if (next[id] <= 0) delete next[id];
    return next;
  });

  const scrollToCategory = (id) => {
    setActiveCategory(id);
    setMenuOpen(false);
    const el = categoryRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600;700;800&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'DM Sans', sans-serif; background: #f8f8f6; }
      ::-webkit-scrollbar { width: 6px; height: 6px; }
      ::-webkit-scrollbar-track { background: #f1f1f1; }
      ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 3px; }
      @keyframes slideDown { from { opacity:0; transform:translateY(-12px); } to { opacity:1; transform:translateY(0); } }
      @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      @keyframes pulse { 0%,100%{transform:scale(1);} 50%{transform:scale(1.08);} }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const allProducts = Object.values(PRODUCTS).flat();

const filteredProducts = allProducts.filter((p) =>
  p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  p.desc.toLowerCase().includes(searchQuery.toLowerCase())
);


  return (
    <div style={{ minHeight: "100vh", background: "#f8f8f6", fontFamily: "'DM Sans', sans-serif" }}>

      {/* HEADER */}
   <header style={{
  background: "#fff",
  position: "sticky",
  top: 0,
  zIndex: 100,
  boxShadow: "0 2px 20px rgba(0,0,0,0.08)",
  borderBottom: "1px solid #f0f0f0",
}}>

  {/* TOP NAVBAR */}
  <div style={{
    maxWidth: 1200,
    margin: "0 auto",
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    gap: 14,
    flexWrap: "wrap",
  }}>

    {/* MOBILE MENU BTN */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      style={{
        display: window.innerWidth <= 768 ? "flex" : "none",
        background: "#f5f5f5",
        border: "none",
        width: 42,
        height: 42,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        fontSize: 20,
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      ☰
    </button>

    {/* LOGO */}
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      flexShrink: 0,
    }}>
      <div style={{
        width: 44,
        height: 44,
        background: "linear-gradient(135deg,#C41E3A,#8B0000)",
        borderRadius: 14,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 20,
        color: "#fff",
      }}>
        🥩
      </div>

      <div style={{ minWidth: 0 }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
          fontSize: window.innerWidth <= 768 ? 16 : 20,
          color: "#C41E3A",
          whiteSpace: "nowrap",
        }}>
          Bengal Jhatka
        </div>

        <div style={{
          fontSize: 10,
          color: "#888",
          letterSpacing: 1.5,
          textTransform: "uppercase",
          fontWeight: 700,
        }}>
          Fresh Meat Market
        </div>
      </div>
    </div>

    {/* SEARCH */}
    <div style={{
  flex: 1,
  minWidth: isMobile ? "100%" : 260,
  position: "relative",
  order: isMobile ? 3 : 0,
}}>
  <input
    type="text"
    placeholder="Search chicken, mutton, kabab..."
    value={searchQuery}
    onChange={(e) => {
      setSearchQuery(e.target.value);
      setSearchOpen(true);
    }}
    onFocus={() => setSearchOpen(true)}
    style={{
      width: "100%",
      height: 48,
      borderRadius: 14,
      border: "2px solid #ececec",
      outline: "none",
      padding: "0 52px 0 18px",
      fontSize: 14,
      background: "#fafafa",
      color: "#111",
    }}
  />

  {/* SEARCH ICON */}
  <div style={{
    position: "absolute",
    right: 16,
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: 18,
    color: "#888",
    pointerEvents: "none",
  }}>
    🔍
  </div>

  {/* SEARCH RESULTS */}
  {searchOpen && searchQuery.trim() !== "" && (
    <div style={{
      position: "absolute",
      top: "calc(100% + 8px)",
      left: 0,
      right: 0,
      background: "#fff",
      borderRadius: 16,
      boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
      overflow: "hidden",
      zIndex: 999,
      maxHeight: 350,
      overflowY: "auto",
    }}>
      {filteredProducts.length > 0 ? (
        filteredProducts.map((p) => (
          <div
            key={p.id}
            onClick={() => {
              addToCart(p);
              setSearchQuery("");
              setSearchOpen(false);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: 12,
              cursor: "pointer",
              borderBottom: "1px solid #f4f4f4",
            }}
          >
            <img
              src={p.img}
              alt={p.name}
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                objectFit: "cover",
                flexShrink: 0,
              }}
            />

            <div style={{ flex: 1 }}>
              <div style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#111",
              }}>
                {p.name}
              </div>

              <div style={{
                fontSize: 11,
                color: "#888",
                marginTop: 2,
              }}>
                {p.weight}
              </div>
            </div>

            <div style={{
              fontSize: 14,
              fontWeight: 800,
              color: "#C41E3A",
            }}>
              ₹{p.price}
            </div>
          </div>
        ))
      ) : (
        <div style={{
          padding: 18,
          textAlign: "center",
          color: "#888",
          fontSize: 13,
        }}>
          No products found
        </div>
      )}
    </div>
  )}
</div>
    {/* CART BTN */}
    <button
      onClick={() => setShowCart(true)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: cartCount > 0
          ? "linear-gradient(135deg,#C41E3A,#8B0000)"
          : "#f5f5f5",
        color: cartCount > 0 ? "#fff" : "#444",
        border: "none",
        borderRadius: 14,
        padding: window.innerWidth <= 768 ? "10px 12px" : "12px 18px",
        fontWeight: 700,
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      🛒
      {window.innerWidth > 768 && (
        <span>
          {cartCount > 0
            ? `${cartCount} • ₹${cartTotal}`
            : "Cart"}
        </span>
      )}
    </button>
  </div>

  {/* CATEGORY NAV */}
  <div style={{
    borderTop: "1px solid #f5f5f5",
    overflowX: "auto",
    background: "#fff",
  }}>
    <div style={{
      maxWidth: 1200,
      margin: "0 auto",
      padding: "0 12px",
      display: "flex",
      gap: 6,
      minWidth: "max-content",
    }}>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => scrollToCategory(cat.id)}
          style={{
            border: "none",
            background: activeCategory === cat.id
              ? "#fff1f3"
              : "transparent",
            color: activeCategory === cat.id
              ? "#C41E3A"
              : "#555",
            padding: "12px 14px",
            borderRadius: 12,
            fontWeight: 700,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            whiteSpace: "nowrap",
            fontSize: 13,
            margin: "8px 0",
            transition: "0.2s",
          }}
        >
          <span>{cat.icon}</span>
          {cat.label}
        </button>
      ))}
    </div>
  </div>
</header>

      {/* HERO BANNER */}
      <div style={{
        background: "linear-gradient(135deg, #8B0000 0%, #C41E3A 50%, #E74C3C 100%)",
        padding: "40px 16px", position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-60px", right: "-40px", width: 300, height: 300,
          background: "rgba(255,255,255,0.05)", borderRadius: "50%",
        }} />
        <div style={{
          position: "absolute", bottom: "-80px", left: "30%", width: 200, height: 200,
          background: "rgba(255,255,255,0.04)", borderRadius: "50%",
        }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600, marginBottom: 10 }}>
              🏆 Delhi's Freshest Meat
            </div>
            <div style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, lineHeight: 1.2, marginBottom: 12 }}>
              Bengal Jhatka<br />
              <span style={{ color: "#FFD700" }}>Meat Market</span>
            </div>
            <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 15, marginBottom: 24, lineHeight: 1.6 }}>
              Farm fresh. Hygienically cut. Delivered to your door<br />
              <strong>before you wake up.</strong>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button onClick={() => scrollToCategory("raw-chicken")} style={{
                background: "#fff", color: "#C41E3A", border: "none", borderRadius: 12,
                padding: "12px 24px", fontWeight: 800, fontSize: 14, cursor: "pointer",
              }}>Shop Now →</button>
              <div style={{
                background: "rgba(255,255,255,0.15)", color: "#fff", borderRadius: 12,
                padding: "12px 24px", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 6,
              }}>
                🚴 Free delivery on ₹799+
              </div>
            </div>
          </div>
          <div style={{ fontSize: "clamp(60px, 12vw, 120px)", opacity: 0.9, flexShrink: 0 }}>🥩</div>
        </div>
      </div>

      {/* OFFERS STRIP */}
      <div style={{ background: "#fff", borderBottom: "1px solid #f0f0f0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px", display: "flex", overflowX: "auto", scrollbarWidth: "none", gap: 0 }}>
          {OFFERS.map((offer, i) => (
            <div key={offer.id} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "14px 24px",
              borderRight: i < OFFERS.length - 1 ? "1px solid #f0f0f0" : "none",
              whiteSpace: "nowrap", flexShrink: 0,
            }}>
              <span style={{ fontSize: 22 }}>{offer.icon}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a1a" }}>{offer.title}</div>
                <div style={{ fontSize: 11, color: "#888" }}>{offer.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 16px 60px" }}>

        {/* Category Sections */}
        {CATEGORIES.map(cat => (
          <div key={cat.id} ref={el => categoryRefs.current[cat.id] = el}
            style={{ marginBottom: 40, scrollMarginTop: 140 }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 28 }}>{cat.icon}</span>
                  <div>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3vw, 26px)", fontWeight: 800, color: "#1a1a1a", lineHeight: 1.2 }}>
                      {cat.label}
                    </h2>
                    <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{PRODUCTS[cat.id].length} products</div>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <span style={{ fontSize: 11, color: "#C41E3A", fontWeight: 700, background: "#fff5f5", padding: "4px 10px", borderRadius: 20 }}>
                  Fresh Daily ✓
                </span>
              </div>
            </div>
            <ProductSlider
              products={PRODUCTS[cat.id]}
              cart={cart}
              onAdd={addToCart}
              onInc={incItem}
              onDec={decItem}
            />
          </div>
        ))}

        {/* WHY US section */}
        <div style={{
          background: "linear-gradient(135deg, #1a1a1a, #2d2d2d)",
          borderRadius: 20, padding: "40px 32px", marginTop: 20,
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32,
        }}>
          <div style={{ color: "#fff" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 800, marginBottom: 8, color: "#FFD700" }}>Why Bengal Jhatka?</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 1.6 }}>
              We bring you the freshest Jhatka meat, sourced directly from farm-certified suppliers, delivered hygienically at your doorstep.
            </div>
          </div>
          {[
            { icon: "🌡️", title: "Cold Chain Delivery", desc: "Maintained at 0–4°C throughout" },
            { icon: "⚖️", title: "Exact Weight", desc: "What you pay for is what you get" },
            { icon: "🔪", title: "Expert Cutting", desc: "Master butchers, 15+ years experience" },
            { icon: "🌿", title: "No Preservatives", desc: "100% natural, no additives" },
          ].map(item => (
            <div key={item.title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ fontSize: 32, flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{item.title}</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: "#1a1a1a", color: "#fff", padding: "40px 16px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 32, marginBottom: 32 }}>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 800, color: "#C41E3A", marginBottom: 8 }}>Bengal Jhatka</div>
              <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.7 }}>Fresh Jhatka meat delivered daily to your doorstep. Premium quality, guaranteed.</div>
            </div>
            {[
              { title: "Quick Links", items: ["Home", "All Products", "Offers", "Track Order"] },
              { title: "Categories", items: ["Raw Chicken", "Raw Mutton", "Seekh Kabab", "Gym Protein"] },
              { title: "Contact", items: ["📞 +91 98765 43210", "📧 hello@bengaljhatka.in", "📍 Delhi NCR", "⏰ 6AM – 11PM"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontWeight: 700, marginBottom: 12, color: "#fff", fontSize: 14 }}>{col.title}</div>
                {col.items.map(item => (
                  <div key={item} style={{ fontSize: 13, color: "#888", marginBottom: 8, cursor: "pointer" }}>{item}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #2d2d2d", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ fontSize: 12, color: "#666" }}>© 2025 Bengal Jhatka Meat. All rights reserved.</div>
            <div style={{ display: "flex", gap: 16 }}>
              {["Privacy Policy", "Terms", "Refund Policy"].map(link => (
                <span key={link} style={{ fontSize: 12, color: "#666", cursor: "pointer" }}>{link}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY CART BAR (mobile) */}
      {cartCount > 0 && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 150,
          background: "linear-gradient(135deg, #C41E3A, #8B0000)",
          padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center",
          boxShadow: "0 -4px 20px rgba(196,30,58,0.3)", cursor: "pointer",
        }} onClick={() => setShowCart(true)}>
          <div style={{ color: "#fff" }}>
            <div style={{ fontSize: 12, opacity: 0.85 }}>{cartCount} item{cartCount > 1 ? "s" : ""} in cart</div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>₹{cartTotal}</div>
          </div>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", gap: 6 }}>
            View Cart <span style={{ fontSize: 18 }}>🛒</span>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div style={{
          position: "fixed", top: 80, right: 20, zIndex: 500,
          background: "#1a1a1a", color: "#fff", padding: "12px 20px",
          borderRadius: 12, fontSize: 13, fontWeight: 600,
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          animation: "slideDown 0.3s ease",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <span style={{ color: "#4CAF50" }}>✓</span> {toast}
        </div>
      )}

      {/* CART DRAWER */}
      {showCart && (
        <CartDrawer
          cart={cart}
          products={PRODUCTS}
          onClose={() => setShowCart(false)}
          onInc={incItem}
          onDec={decItem}
          onCheckout={() => { setShowCart(false); setShowCheckout(true); }}
        />
      )}

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <CheckoutModal
          cart={cart}
          products={PRODUCTS}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => setCart({})}
        />
      )}
    </div>
  );
}
