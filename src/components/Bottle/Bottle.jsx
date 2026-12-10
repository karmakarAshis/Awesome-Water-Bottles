import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, Package } from 'lucide-react';
import clsx from 'clsx';
import './Bottle.css'

const Bottle = ({ bottle, handleAddToCart }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isLiked, setIsLiked] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    const { img, name, price, stock, ratings, ratingsCount } = bottle;

    const handleAddToCartOptimized = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsAdding(true);
        handleAddToCart(bottle);
        setTimeout(() => setIsAdding(false), 300);
    };

    const getStockStatus = () => {
        if (stock > 10) return { status: 'In Stock', color: 'var(--success-color)', icon: Package };
        if (stock > 0) return { status: `Only ${stock} left`, color: 'var(--warning-color)', icon: Package };
        return { status: 'Out of Stock', color: 'var(--accent-color)', icon: Package };
    };

    const stockInfo = getStockStatus();

    return (
        <div
            className={`card bottle ${isAdding ? 'adding' : ''} ${isHovered ? 'hovered' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="card-image-container">
                <img
                    src={img}
                    width="320px"
                    alt={name}
                    loading="lazy"
                    style={{
                        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                        transition: 'transform 0.5s ease'
                    }}
                />
                <button
                    className="like-button"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setIsLiked(!isLiked);
                    }}
                    aria-label="Like bottle"
                >
                    <Heart
                        size={20}
                        fill={isLiked ? 'currentColor' : 'none'}
                        className={isLiked ? 'text-red-500' : 'text-gray-400'}
                    />
                </button>
            </div>

            <div className="bottle-content">
                <h3 className="bottle-title">{name}</h3>

                <div className="rating-container">
                    <div className="rating-stars">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={16}
                                fill={i < ratings ? 'currentColor' : 'none'}
                                color={i < ratings ? '#fbbf24' : '#d1d5db'}
                            />
                        ))}
                    </div>
                    <span className="rating-count">({ratingsCount})</span>
                </div>

                <div className="price-section">
                    <span className="price-label">Price:</span>
                    <span className="price-value">${price}</span>
                    <span className="shipping-info">+Shipping</span>
                </div>

                <div className="stock-status">
                    <stockInfo.icon
                        size={16}
                        style={{ color: stockInfo.color }}
                    />
                    <span
                        style={{
                            color: stockInfo.color,
                            fontWeight: stock < 5 ? '600' : '400'
                        }}
                    >
                        {stockInfo.status}
                    </span>
                </div>

                <button
                    onClick={handleAddToCartOptimized}
                    className={clsx(
                        'add-to-cart-btn',
                        { 'adding': isAdding, 'disabled': !stock },
                        'w-full py-3 px-4 rounded-lg font-medium transition-all duration-300'
                    )}
                    disabled={!stock}
                    style={{
                        background: isHovered
                            ? `linear-gradient(135deg, var(--primary-color), var(--primary-hover))`
                            : 'var(--surface-light)',
                        color: isHovered ? 'white' : 'var(--primary-color)',
                        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                        boxShadow: isHovered ? 'var(--shadow-md)' : 'none'
                    }}
                    onMouseEnter={(e) => {
                        if (stock) {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                >
                    <ShoppingCart size={18} style={{ marginRight: '8px' }} />
                    {isAdding ? 'Adding...' : !stock ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>

            {isHovered && stock > 0 && (
                <div className="quick-preview">
                    <span>Free shipping on orders over $50</span>
                </div>
            )}
        </div>
    );
};

export default Bottle;