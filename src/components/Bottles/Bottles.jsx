import React, { use, useState, useMemo } from 'react';
import Bottle from '../Bottle/Bottle';
import { ShoppingCart, X, Trash2, CreditCard, Package } from 'lucide-react';
import './Bottles.css'

const Bottles = ({ bottlesPromise }) => {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const bottles = use(bottlesPromise)

    const handleAddToCart = (bottle) => {
        const existingItem = cart.find(item => item.id === bottle.id);
        if (existingItem) {
            setCart(cart.map(item =>
                item.id === bottle.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { ...bottle, quantity: 1 }]);
        }
    };

    const cartTotal = useMemo(() => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }, [cart]);

    const cartItemCount = useMemo(() => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }, [cart]);

    const removeFromCart = (bottleId) => {
        setCart(cart.filter(item => item.id !== bottleId));
    };

    const updateQuantity = (bottleId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(bottleId);
            return;
        }
        setCart(cart.map(item =>
            item.id === bottleId
                ? { ...item, quantity: newQuantity }
                : item
        ));
    };

    const checkout = async () => {
        setIsProcessing(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setCart([]);
        setIsProcessing(false);
        setIsCartOpen(false);
    };

    return (
        <div>
            <div className="app-header">
                <h1 className="app-title">Water Bottles</h1>
                <p className="app-subtitle">Premium Quality Steel Bottles</p>
            </div>

            <div className='cart-container'>
                <button
                    onClick={() => setIsCartOpen(!isCartOpen)}
                    className='cart-toggle-btn'
                >
                    <ShoppingCart size={24} />
                    {cartItemCount > 0 && (
                        <span className='cart-badge'>{cartItemCount}</span>
                    )}
                </button>

                {isCartOpen && (
                    <div className='cart-dropdown'>
                        <div className='cart-header'>
                            <h3>Shopping Cart</h3>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className='close-cart-btn'
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {cart.length === 0 ? (
                            <div className='empty-cart'>
                                <Package size={48} className='text-gray-400' />
                                <p>Your cart is empty</p>
                            </div>
                        ) : (
                            <>
                                <div className='cart-items'>
                                    {cart.map(item => (
                                        <div key={item.id} className='cart-item'>
                                            <img
                                                src={item.img}
                                                alt={item.name}
                                                width="60"
                                                height="60"
                                                loading="lazy"
                                            />
                                            <div className='item-details'>
                                                <h4>{item.name}</h4>
                                                <p className='item-price'>${item.price}</p>
                                                <p className='item-stock'>Stock: {item.stock}</p>
                                            </div>
                                            <div className='quantity-controls'>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className='quantity-btn'
                                                >
                                                    -
                                                </button>
                                                <span className='quantity-display'>{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className='quantity-btn'
                                                    disabled={item.quantity >= item.stock}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className='remove-item-btn'
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className='cart-footer'>
                                    <div className='cart-total'>
                                        <span>Total:</span>
                                        <span className='total-amount'>${cartTotal}</span>
                                    </div>
                                    <button
                                        onClick={checkout}
                                        className='checkout-btn'
                                        disabled={isProcessing || cart.length === 0}
                                    >
                                        {isProcessing ? (
                                            <>
                                                <div className='spinner' /> Processing...
                                            </>
                                        ) : (
                                            <>
                                                <CreditCard size={20} style={{ marginRight: '8px' }} />
                                                Checkout
                                            </>
                                        )}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>

            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle
                        key={bottle.id}
                        handleAddToCart={handleAddToCart}
                        bottle={bottle}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;