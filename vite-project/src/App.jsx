import './App.css'
import nikeImg from './assets/nike.svg'
import AdidasImg from './assets/Adidas.webp'
import pumaImg from './assets/puma.webp'
import rebokImg from './assets/rebok.webp'
import nike2Img from './assets/nike2.jpg'
import valentineImg from './assets/valentine.webp'


const ProductCard = ({ product }) => {
  return (
    <div className="card" style={{ backgroundColor: product.cardBg }}>
      <div className="white-box">
        <button className="heart-icon">♡</button>
        <img src={product.image} alt={product.name} className="product-img" />
      </div>
      <div className="card-body">
        <h4 className="product-title">{product.brand} {product.name}</h4>
        <p className="product-price">${product.price}</p>
        <p className="product-desc">{product.description}</p>
        <button className="cart-btn" style={{ backgroundColor: product.btnBg }}>
          <span className="cart-emoji">🛒</span> {product.btnText}
        </button>
      </div>
    </div>
  );
};

function App() {
  const products = [
    { id: 1, brand: 'nike', name: 'Air Force 1', price: '89.99', description: 'Classic white and black git push -u origin main.', cardBg: '#D1D1D1', btnBg: '#9E9E9E', btnText: 'Add to cart', image: nikeImg },
    { id: 2, brand: 'Adidas', name: 'Superstar', price: '95.00', description: 'The icon of street style.', cardBg: '#80CAFF', btnBg: '#FFC107', btnText: 'Buy Now', image: AdidasImg },
    { id: 3, brand: 'puma', name: 'Suede Classic', price: '75.00', description: 'Legendary look since 1968.', cardBg: '#C398EB', btnBg: '#00FFAA', btnText: 'Check out', image: pumaImg },
    { id: 4, brand: 'rebok', name: 'Club C 85', price: '80.00', description: 'Clean, minimalist vintage style.', cardBg: '#FF99D6', btnBg: '#F9E131', btnText: 'Add to bag', image: rebokImg },
    { id: 5, brand: 'nike2', name: '574 Core', price: '85.00', description: 'The most New Balance shoe ever.', cardBg: '#BDBDBD', btnBg: '#00D9C0', btnText: 'Get it now', image: nike2Img },
    { id: 6, brand: 'valentine', name: 'Old Skool', price: '65.00', description: 'The classic skate shoe.', cardBg: '#66FF66', btnBg: '#FFA500', btnText: 'Quick Buy', image: valentineImg },
  ];

  return (
    <div className="main-wrapper">
      <h1 className="page-title">Products</h1>
      <div className="grid-container">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

export default App;
