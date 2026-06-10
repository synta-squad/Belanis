import { useState, useEffect } from 'react';
import PublicView from './PublicView';
import AdminView from './AdminView';

export default function App() {
  // Master Architecture Data Management States
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [systemLog, setSystemLog] = useState("System online. Fetch complete.");
  
  // Dynamic View View Tracker (true = Admin View, false = Public View)
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Cart state management
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Form states for creating products
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');

  // 1. [READ] Operation (Shared Database Pull)
  useEffect(() => {
    const fetchMasterPayload = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products?limit=8');
        if (!response.ok) throw new Error('Failed to load initial API catalog bundle.');
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMasterPayload();
  }, []);

  // 2. [CREATE] Operation (HTTP POST)
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return alert("Please specify both Title and Price metrics.");

    setSystemLog("POST: Dispatching object data map package to server endpoints...");
    try {
      const response = await fetch('https://fakestoreapi.com/products', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, price: parseFloat(newPrice), image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', category: 'Accessories' })
      });
      if (!response.ok) throw new Error('POST operation transmission failed.');
      const verifiedItem = await response.json();
      
      // Update our single source of truth array locally
      setProducts([verifiedItem, ...products]);
      setSystemLog(`POST Success! Server assigned ID: ${verifiedItem.id}. Item appended into master pipeline.`);
      setNewTitle('');
      setNewPrice('');
    } catch (err) {
      setSystemLog(`POST Error: ${err.message}`);
    }
  };

  // 3. [UPDATE] Operation (HTTP PUT)
  const handleUpdate = async (id) => {
    const updatedPrice = prompt("Input updated retail price parameters:");
    if (!updatedPrice || isNaN(updatedPrice)) return alert("Value entry must map to a number format.");

    setSystemLog(`PUT: Amending record parameters on product ID #${id}...`);
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: parseFloat(updatedPrice) })
      });
      if (!response.ok) throw new Error('PUT modifications declined.');
      
      // Update state locally
      setProducts(products.map(p => p.id === id ? { ...p, price: parseFloat(updatedPrice) } : p));
      setSystemLog(`PUT Success! Server synchronized ID #${id}. Local views adjusted.`);
    } catch (err) {
      setSystemLog(`PUT Error: ${err.message}`);
    }
  };

  // 4. [DELETE] Operation (HTTP DELETE)
  const handleDelete = async (id) => {
    if (!confirm(`Confirm hard deletion profile sequence for record ID #${id}?`)) return;

    setSystemLog(`DELETE: Sending drop instruction for record ID #${id}...`);
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error('DELETE tracking drop handshake failed.');
      
      // Remove item from our array state
      setProducts(products.filter(p => p.id !== id));
      setSystemLog(`DELETE Success! Object ID #${id} unlinked from cloud structure and local views.`);
    } catch (err) {
      setSystemLog(`DELETE Error: ${err.message}`);
    }
  };

  // 5. [CART] Operation - Add to Cart
  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      // If product already in cart, increase quantity
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Add new product to cart
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    setSystemLog(`✅ Product "${product.title}" added to cart!`);
  };

  const handleRemoveFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  if (loading) return <div style={styles.fallback}>📡 Synchronizing Global App Pipeline...</div>;
  if (error) return <div style={styles.fallbackError}>⚠️ Core Data Route Blocked: {error}</div>;

  return (
    <div style={styles.globalWrapper}>
      {/* Dynamic View Mode Toggle Switch Controller */}
      <div style={styles.navBar}>
        <div style={styles.brand}>BELANIS</div>
        <button 
          onClick={() => setIsAdminMode(!isAdminMode)} 
          style={isAdminMode ? styles.toggleBtnAdmin : styles.toggleBtnPublic}
        >
          {isAdminMode ? "🔄 Switch to Public Storefront View" : "🛠️ Switch to Admin Management View"}
        </button>
        <button 
          onClick={() => setShowCart(!showCart)}
          style={styles.cartBtn}
        >
          🛒 Cart ({cart.length})
        </button>
      </div>

      {/* Cart Display Modal */}
      {showCart && (
        <div style={styles.cartModal}>
          <div style={styles.cartContent}>
            <div style={styles.cartHeader}>
              <h2>Shopping Cart</h2>
              <button onClick={() => setShowCart(false)} style={styles.closeBtn}>✕</button>
            </div>
            {cart.length === 0 ? (
              <p style={styles.emptyCart}>Your cart is empty</p>
            ) : (
              <>
                <div style={styles.cartItems}>
                  {cart.map((item) => (
                    <div key={item.id} style={styles.cartItem}>
                      <div style={styles.cartItemInfo}>
                        <h4 style={styles.cartItemTitle}>{item.title}</h4>
                        <p style={styles.cartItemPrice}>${item.price.toFixed(2)} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <button 
                        onClick={() => handleRemoveFromCart(item.id)}
                        style={styles.removeBtn}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div style={styles.cartFooter}>
                  <p style={styles.totalPrice}>Total: ${getTotalPrice()}</p>
                  <button style={styles.checkoutBtn}>Proceed to Checkout</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <main style={styles.mainContent}>
        {isAdminMode ? (
          <AdminView 
            products={products}
            systemLog={systemLog}
            newTitle={newTitle}
            setNewTitle={setNewTitle}
            newPrice={newPrice}
            setNewPrice={setNewPrice}
            onCreate={handleCreate}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ) : (
          <PublicView products={products} onAddToCart={handleAddToCart} />
        )}
      </main>
    </div>
  );
}

const styles = {
  globalWrapper: { minHeight: '100vh', backgroundColor: '#f8fafc', paddingBottom: '60px' },
  navBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0f172a', padding: '15px 30px', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' },
  brand: { fontWeight: 'bold', fontSize: '18px', letterSpacing: '0.5px' },
  toggleBtnPublic: { backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' },
  toggleBtnAdmin: { backgroundColor: '#4f46e5', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' },
  cartBtn: { backgroundColor: '#059669', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' },
  cartModal: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'flex-end', zIndex: 1000 },
  cartContent: { backgroundColor: '#fff', width: '400px', height: '100vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', boxShadow: '-4px 0 6px rgba(0,0,0,0.1)' },
  cartHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#0f172a', color: '#fff' },
  closeBtn: { backgroundColor: 'transparent', border: 'none', color: '#fff', fontSize: '24px', cursor: 'pointer' },
  cartItems: { flex: 1, overflow: 'auto', padding: '20px' },
  cartItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid #e2e8f0', gap: '10px' },
  cartItemInfo: { flex: 1 },
  cartItemTitle: { margin: '0 0 8px 0', fontSize: '14px', color: '#1e293b', fontWeight: '600' },
  cartItemPrice: { margin: 0, fontSize: '13px', color: '#64748b' },
  removeBtn: { backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  emptyCart: { textAlign: 'center', color: '#64748b', padding: '40px 20px' },
  cartFooter: { padding: '20px', borderTop: '1px solid #e2e8f0', backgroundColor: '#f8fafc' },
  totalPrice: { fontSize: '18px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 12px 0' },
  checkoutBtn: { width: '100%', backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' },
  mainContent: { padding: '40px 20px' },
  fallback: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '18px', fontFamily: 'sans-serif', color: '#475569' },
  fallbackError: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '18px', fontFamily: 'sans-serif', color: '#ef4444', fontWeight: 'bold' }
};