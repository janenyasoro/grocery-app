function ProductCard({ product, addToCart }) {
    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            textAlign: 'center',
            transition: 'transform 0.2s',
            cursor: 'pointer',
            backgroundColor: 'inherit',
            color: 'inherit'
        }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            <div style={{ fontSize: '60px', marginBottom: '10px' }}>
                {product.image}
            </div>
            <h3 style={{ margin: '10px 0' }}>{product.name}</h3>
            <p style={{ color: '#666', margin: '5px 0' }}>{product.category}</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', margin: '10px 0' }}>
                ${product.price.toFixed(2)}
            </p>
            <button
                onClick={handleAddToCart}
                style={{
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'background-color 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4CAF50'}
            >
                Add to Cart 🛒
            </button>
        </div>
    );
}

export default ProductCard;