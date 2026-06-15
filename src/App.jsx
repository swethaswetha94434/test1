import { useState } from "react";
import dress1 from "./assets/dress1.jpeg";
import dress2 from "./assets/dress2.jpeg";
import dress3 from "./assets/dress3.jpeg";
import dress4 from "./assets/dress4.jpeg";
import dress5 from "./assets/dress5.jpeg";
import dress6 from "./assets/dress6.jpeg";
import dress7 from "./assets/dress7.jpeg";
import dress8 from "./assets/dress8.jpeg";
import dress9 from "./assets/dress9.jpeg";
import dress10 from "./assets/dress10.jpeg";
import dress11 from "./assets/dress11.jpeg";
import dress12 from "./assets/dress12.jpeg";
import dress13 from "./assets/dress13.jpeg";
import dress14 from "./assets/dress14.jpeg";
import dress15 from "./assets/dress15.jpeg";
import dress16 from "./assets/dress16.jpeg";
import dress17 from "./assets/dress17.jpeg";
import dress18 from "./assets/dress18.jpeg";
import dress19 from "./assets/dress19.jpeg";
import dress20 from "./assets/dress20.jpeg";
import dress21 from "./assets/dress21.jpeg";
import dress22 from "./assets/dress22.jpeg";
import dress23 from "./assets/dress23.jpeg";
import dress24 from "./assets/dress24.jpeg";
import dress25 from "./assets/dress25.jpeg";
import dress26 from "./assets/dress26.jpeg";
import dress27 from "./assets/dress27.jpeg";
import dress28 from "./assets/dress28.jpeg";
import dress29 from "./assets/dress29.jpeg";
import dress30 from "./assets/dress30.jpeg";
import dress31 from "./assets/dress31.jpeg";
import dress32 from "./assets/dress32.jpeg";


function App() {
  // Products are added directly in code. No Add Product form/card is shown.
  const [products] = useState([
    {
      id: 1,
      name: "Maxi",
      price: 499,
      category: "Casual & Everyday Wear",
      image: dress1
    },
    {
      id: 2,
      name: "Long Maxi",
      price: 599,
      category: "Casual & Everyday Wear",
      image: dress2
    },
    {
      id: 3,
      name: "Gown",
      price: 799,
      category: "Party Wear",
      image: dress3
    },
    {
      id: 4,
      name: "Party Gown",
      price: 999,
      category: "Party Wear",
      image: dress4
    },
    {
      id: 5,
      name: "Bodycon",
      price: 499,
      category: "Party Wear",
      image: dress5
    },
    {
      id: 6,
      name: "casual bodycon",
      price: 350,
      category: "Casual & Everyday Wear",
      image: dress6
    },
    {
      id: 7,
      name: "Long kurti",
      price: 500,
      category: "Party Wear",
      image: dress7
    },
    {
      id: 8,
      name: "Straight kurti",
      price: 399,
      category: "Casual & Everyday Wear",
      image: dress8
    },
    {
      id: 9,
      name: "Party kurti",
      price: 799,
      category: "Party Wear",
      image: dress9
    },
    {
      id: 10,
      name: "Normal kurtiset",
      price: 350,
      category: "Casual & Everyday Wear",
      image: dress10
    },
    {
      id: 11,
      name: "Palazzo",
      price: 400,
      category: "Casual & Everyday Wear",
      image: dress11
    },
    {
      id: 12,
      name: "Anglefit",
      price: 250,
      category: "Casual & Everyday Wear",
      image: dress12
    },
    {
      id: 13,
      name: "Leggings",
      price: 399,
      category: "Casual & Everyday Wear",
      image: dress13
    },
    {
      id: 14,
      name: "Combo Jeggings",
      price: 499,
      category: "Athleisure & Sportswear",
      image: dress14
    },
    {
      id: 15,
      name: "Jeggings",
      price: 499,
      category: "Athleisure & Sportswear",
      image: dress15
    },
    {
      id: 16,
      name: "Jeans",
      price: 450,
      category: "Formal & Business Wear",
      image: dress16
    },
    {
      id: 17,
      name: "Aline Jeans",
      price: 500,
      category: "Formal & Business Wear",
      image: dress17
    },
    {
      id: 18,
      name: "T-shirts",
      price: 250,
      category: "Casual & Everyday Wear",
      image: dress18
    },
    {
      id: 19,
      name: "Office T-shirts",
      price: 300,
      category: "Formal & Business Wear",
      image: dress19
    },
    {
      id: 20,
      name: "Shirts",
      price: 350,
      category: "Formal & Business Wear",
      image: dress20
    },
    {
      id: 21,
      name: "Huddy",
      price: 400,
      category: "Casual & Everyday Wear",
      image: dress21
    },
    {
      id: 22,
      name: "Sweaters",
      price: 499,
      category: "Winter Wear",
      image: dress22
    },
    {
      id: 23,
      name: "Jackets",
      price: 699,
      category: "Winter Wear",
      image: dress23
    },
    {
      id: 24,
      name: "Nightdress",
      price: 500,
      category: "Casual & Everyday Wear",
      image: dress24
    },
    {
      id: 25,
      name: "Cotton Saree",
      price: 999,
      category: "Casual & Everyday Wear",
      image: dress25
    },
    {
      id: 26,
      name: "Bridal Saree",
      price: 15000,
      category: "Ethnic & Festive Wear",
      image: dress26
    },
    {
      id: 27,
      name: "Silk Saree",
      price: 1000,
      category: "Ethnic & Festive Wear",
      image: dress27
    },
    {
      id: 28,
      name: "Lehanga",
      price: 5000,
      category: "Ethnic & Festive Wear",
      image: dress28
    },
    {
      id: 29,
      name: "Sports Wear",
      price: 5000,
      category: "Athleisure & Sportswear",
      image: dress29
    },
  ]);

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const filteredProducts = products.filter((product) => {
    const searchMatch = product.name.toLowerCase().includes(search.toLowerCase());
    const categoryMatch = category === "All" || product.category === category;
    return searchMatch && categoryMatch;
  });

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <nav className="navbar">
        <h1>SVI Shop</h1>
        <a href="#cart-section" className="cart-btn">
          Cart: {cart.length}
        </a>
      </nav>

      <section className="hero">
        <h2>Women's wear</h2>
        <p>Trendy and comfortable Women’s wear for every occasion.</p>
      </section>

      <section className="filters">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Casual & Everyday Wear">Casual & Everyday Wear</option>
          <option value="Formal & Business Wear">Formal & Business Wear</option>
          <option value="Athleisure & Sportswear">Athleisure & Sportswear</option>
          <option value="Ethnic & Festive Wear">Ethnic & Festive Wear</option>
          <option value="Party Wear">Party Wear</option>
          <option value="Winter Wear">Winter Wear</option>
          
        </select>
      </section>

      <main className="main-container">
        <section className="products">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h4>₹{product.price}</h4>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </section>

        <aside className="cart" id="cart-section">
          <h2>Cart Items</h2>

          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <h4>{item.name}</h4>
                <p>Price: ₹{item.price}</p>

                <div className="quantity-box">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                <p>Subtotal: ₹{item.price * item.quantity}</p>
                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            ))
          )}

          <h3>Total: ₹{totalAmount}</h3>
        </aside>
        
      </main><section className="about-101">
      <div className="about-102">
        <div className="about-103">
          <h2>About Our Women's Wear Website</h2>
          <p>
            Welcome to our collection buying platform. We help customers find the best
            new and used collection with trusted details, clear pricing, and easy
            booking options.
          </p>
          <p>
            latest Women’s fashion collections including casual wear, 
            formal wear, party wear, sportswear, and accessories. Our 
            Women’s wear website offers stylish, comfortable, and affordable 
            outfits for every occasion.
          </p>

          <button className="about-104">Explore Collection</button>
        </div>

        <div className="about-105">
          <img src={dress30} alt="dress30" className="about-106" ></img>
          <img src={dress31} alt="dress31" className="about-107"></img>
          <img src={dress32} alt="dress32" className="about-108"></img>
        </div>
      </div>
    </section>
      <footer className="footer">
  <p>© 2026 SVI Shop| Created by Swetha,Varshini,Indhu</p>
</footer>
      
    </div>
  );
}

export default App;
