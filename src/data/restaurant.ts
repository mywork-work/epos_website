import wrapFajita from "@/assets/wrap-fajita.jpg";
import wrapMughlai from "@/assets/wrap-mughlai.jpg";
import wrapXtreme from "@/assets/wrap-xtreme.jpg";
import pizzaTikka from "@/assets/pizza-tikka.jpg";
import pizzaPeri from "@/assets/pizza-peri.jpg";
import pizzaCreamy from "@/assets/pizza-creamy.jpg";
import pizzaCrispy from "@/assets/pizza-crispy.jpg";
import pizzaMughlai from "@/assets/pizza-mughlai.jpg";
import pizzaXtreme from "@/assets/pizza-xtreme.jpg";
import deal1 from "@/assets/deal-1.jpg";
import deal2 from "@/assets/deal-2.jpg";
import deal3 from "@/assets/deal-3.jpg";
import pasta1 from "@/assets/pasta-1.jpg";
import snackbox1 from "@/assets/snackbox-1.jpg";

export interface RestaurantSettings {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  openTime: string;
  closeTime: string;
  deliveryTime: string;
  currency: string;
  footerText: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
}

export const restaurantSettings: RestaurantSettings = {
  name: "14th Street Pizza",
  tagline: "Originally Yours",
  address: "F-7, Islamabad, Pakistan",
  phone: "+92 51 1234567",
  email: "info@14thstreetpizza.com",
  openTime: "11:00 AM",
  closeTime: "2:00 AM",
  deliveryTime: "30 minutes",
  currency: "Rs.",
  footerText: "© 2026 14th Street Pizza. All rights reserved.",
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  },
};

export interface Location {
  id: string;
  name: string;
  area: string;
  city: string;
  eta: string;
}

export const locations: Location[] = [
  { id: "1", name: "F-7 Branch", area: "F-7 Markaz", city: "Islamabad", eta: "~30 min" },
  { id: "2", name: "F-10 Branch", area: "F-10 Markaz", city: "Islamabad", eta: "~25 min" },
  { id: "3", name: "Blue Area", area: "Jinnah Avenue", city: "Islamabad", eta: "~35 min" },
  { id: "4", name: "Bahria Town", area: "Phase 4", city: "Rawalpindi", eta: "~40 min" },
  { id: "5", name: "Saddar Branch", area: "Saddar", city: "Rawalpindi", eta: "~45 min" },
];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  discount?: number;
}

export const categories = [
  "Pizza Wrap",
  "Islamabad Special",
  "Pizza Flavors",
  "Xtreme Pizza",
  "Pasta",
  "Snack Box",
];

export const menuItems: MenuItem[] = [
  // Pizza Wraps
  { id: "w1", name: "Fajita Pizza Wrap", description: "Traditional Red Tikka flavored chunks perfectly marinated with...", price: 424.15, originalPrice: 499, image: wrapFajita, category: "Pizza Wrap", discount: 15 },
  { id: "w2", name: "Mughlai Pizza Wrap", description: "A twist to the classic pizza, the Mughlai wrap is loaded with...", price: 424.15, originalPrice: 499, image: wrapMughlai, category: "Pizza Wrap", discount: 15 },
  { id: "w3", name: "Xtreme Pizza Wrap", description: "For those who dare! Extra spicy wrap with jalapeños and...", price: 424.15, originalPrice: 499, image: wrapXtreme, category: "Pizza Wrap", discount: 15 },

  // Islamabad Special
  { id: "d1", name: "Islamabad Special Deal 1", description: '6" Pan Pizza + 350ml Drink', price: 599, image: deal1, category: "Islamabad Special" },
  { id: "d2", name: "Islamabad Special Deal 2", description: '2 Pan Pizza + Cheesy Rocket + 1.5L Drink', price: 1349, image: deal2, category: "Islamabad Special" },
  { id: "d3", name: "Islamabad Special Deal 3", description: '12" Pan Pizza + Cheesy Bread + 1.5L Drink', price: 1899, image: deal3, category: "Islamabad Special" },

  // Pizza Flavors
  { id: "p1", name: "The Real Tikka", description: "Traditional Red Tikka flavored chunks perfectly marinated with spices.", price: 599, originalPrice: 699, image: pizzaTikka, category: "Pizza Flavors", discount: 15 },
  { id: "p2", name: "Peri Tikka Fusion", description: "A twist to the classic pizza, the Peri Tikka Fusion is made with...", price: 599, originalPrice: 699, image: pizzaPeri, category: "Pizza Flavors", discount: 15 },
  { id: "p3", name: "Creamy Chicken Delight", description: "A delightful mix of chicken fajita chunks, onions, green chili...", price: 599, originalPrice: 699, image: pizzaCreamy, category: "Pizza Flavors", discount: 15 },
  { id: "p4", name: "Crispy Chicken", description: "A delicious combination of crunchy chicken, fresh veggies...", price: 649, originalPrice: 749, image: pizzaCrispy, category: "Pizza Flavors", discount: 13 },
  { id: "p5", name: "Hot Chicken Mughlai", description: "A combination of spiced chicken mughlai, onions and jalapeños.", price: 649, originalPrice: 749, image: pizzaMughlai, category: "Pizza Flavors", discount: 13 },

  // Xtreme Pizza
  { id: "x1", name: "Xtreme Original", description: "Dare to go Xtreme! Our signature extra hot pizza.", price: 749, originalPrice: 899, image: pizzaXtreme, category: "Xtreme Pizza", discount: 17 },
  { id: "x2", name: "Xtreme Peri-Peri", description: "Xtreme level peri-peri with fiery chicken chunks.", price: 749, originalPrice: 899, image: pizzaPeri, category: "Xtreme Pizza", discount: 17 },
  { id: "x3", name: "Xtreme Crispy", description: "Extra crunchy, extra spicy, extra everything!", price: 749, originalPrice: 899, image: pizzaCrispy, category: "Xtreme Pizza", discount: 17 },

  // Pasta
  { id: "pa1", name: "Creamy Alfredo Pasta", description: "Rich and creamy Alfredo sauce with tender chicken pieces.", price: 549, image: pasta1, category: "Pasta" },
  { id: "pa2", name: "Peri Peri Pasta", description: "Spicy peri peri sauce with grilled chicken and fresh veggies.", price: 549, image: pasta1, category: "Pasta" },

  // Snack Box
  { id: "s1", name: "Wings & Fries Box", description: "6 crispy chicken wings with seasoned fries and dip.", price: 449, image: snackbox1, category: "Snack Box" },
  { id: "s2", name: "Nuggets Box", description: "8 chicken nuggets with fries and coleslaw.", price: 399, image: snackbox1, category: "Snack Box" },
];
