import React from 'react';

export default function PublicView({ products, onAddToCart }) {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.mainTitle}>Belanis Marketplace</h1>
        <p style={styles.subtitle}>Discover our curated collection of live products</p>
      </header>

      <div style={styles.grid}>
        {products.map((item) => (
          <div key={item.id} style={styles.card}>
            <div style={styles.imageWrapper}>
              <img src={item.image || 'https://via.placeholder.com/150'} alt={item.title} style={styles.image} />
            </div>
            <div style={styles.cardBody}>
              <span style={styles.category}>{item.category || 'General'}</span>
              <h3 style={styles.productTitle}>{item.title}</h3>
              <div style={styles.priceTag}>${item.price.toFixed(2)}</div>
              <button 
                className="cart-button1"
                onClick={() => onAddToCart(item)}
                style={styles.addToCartBtn}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '10px', fontFamily: 'Segoe UI, sans-serif' },
  header: { textAlign: 'center', marginBottom: '40px', padding: '20px 0' },
  mainTitle: { fontSize: '2.5rem', color: '#0f172a', margin: '0 0 10px 0', fontWeight: '800' },
  subtitle: { fontSize: '1.1rem', color: '#64748b', margin: 0 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '30px' },
  card: { border: 'none', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column', background: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', transition: 'transform 0.2s' },
  imageWrapper: { height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', background: '#fff' },
  image: { maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' },
  cardBody: { padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1, borderTop: '1px solid #f1f5f9' },
  category: { textTransform: 'uppercase', fontSize: '11px', color: '#0284c7', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '0.5px' },
  productTitle: { fontSize: '15px', color: '#1e293b', fontWeight: '600', margin: '0 0 12px 0', flexGrow: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.4' },
  priceTag: { fontSize: '20px', fontWeight: '700', color: '#0f172a' },
  addToCartBtn: { backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '12px 16px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', marginTop: '12px', transition: 'background-color 0.2s' }
};