import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import Cart from '../Cart/Cart';
import './bottles.css';
import { addToStoredCart, getStoreCart, removeFromCart } from '../../utilities/localStorage';

const Bottles = ({ bottlesPromise }) => {

    const bottles = use(bottlesPromise)

    const [cart, setCart] = useState([]);

    // useEffect
    useEffect(() => {
        const storedCartIds = getStoreCart();
        // console.log(storedCartIds, bottles);

        const storedCart = [];

        for (const id of storedCartIds) {
            // console.log(id);
            const cartBottle = bottles.find(bottle => bottle.id === id);
            if (cartBottle) {
                storedCart.push(cartBottle);
            }
        }

        // console.log('stored cart', storedCart);
        setCart(storedCart);

    }, [bottles])

    const handleAddToCart = (bottle) => {
        // console.log('bottle will be added to the cart', bottle);
        const newCart = [...cart, bottle];
        setCart(newCart);

        // save the bottle id in the storage
        addToStoredCart(bottle.id);
    }

    const handleRemoveFromCart = id => {
        console.log('remove item from the cart', id)

        const remainingCart = cart.filter(bottle => bottle.id !== id);
        setCart(remainingCart);
        removeFromCart(id)
    }

    return (
        <div>
            <h4>Bottles: {bottles.length}</h4>
            <p>Added to cart: {cart.length}</p>
            <Cart cart = {cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle
                        key={bottle.id}
                        handleAddToCart={handleAddToCart}
                        bottle={bottle}
                    ></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;