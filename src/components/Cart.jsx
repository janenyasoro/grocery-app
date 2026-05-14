function Cart({ cartItems, removeFromCart, updateQuantity }) {
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (cartItems.length === 0) {
        return (
            <div style={{
                marginTop: '20px',
                padding: '15px',
                borderTop: '2px solid #ddd'
            }}>
                <h3>Your Cart 🛒</h3>
                <p>Your cart is empty</p>
            </div>
        );
    }

    return (
        <div style={{
            marginTop: '20px',
            padding: '15px',
            borderTop: '2px solid #ddd'
        }}>
            <h3>Your Cart 🛒</h3>
            {cartItems.map(item => (
                <div key={item.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                    padding: '10px',
                    borderBottom: '1px solid #eee'
                }}>
                    <div>
                        <strong>{item.name}</strong>
                        <br />
                        <small>${item.price.toFixed(2)} each</small>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '5px',
                                border: '1px solid #ddd',
                                cursor: 'pointer'
                            }}
                        >
                            -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '5px',
                                border: '1px solid #ddd',
                                cursor: 'pointer'
                            }}
                        >
                            +
                        </button>
                        <button
                            onClick={() => removeFromCart(item.id)}
                            style={{
                                backgroundColor: '#ff4444',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                padding: '5px 10px',
                                cursor: 'pointer'
                            }}
                        >
                            Remove
                        </button>
                    </div>
                </div>
            ))}
            <div style={{
                marginTop: '15px',
                paddingTop: '15px',
                borderTop: '2px solid #ddd',
                fontWeight: 'bold',
                fontSize: '18px'
            }}>
                Total: ${totalPrice.toFixed(2)}
            </div>
        </div>
    );
}

export default Cart;