import { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

// creating global storage for food data 
const FoodContext = createContext()

// to get current logged in user email for cart 
const getUserEmail = () => {
    const user = JSON.parse(localStorage.getItem('loggedInUser'))
    return user ? user.email : null
}

// fetching data in this component which further provides data to all children
export const FoodProvider = ({ children }) => {
    const [foods, setFoods] = useState([])
    const [loading, setLoading] = useState(false)
    const [cart, setCart] = useState([])
    const [loginCount, setLoginCount] = useState(
        () => localStorage.getItem('loggedInUser') ? 1 : 0
    )

    useEffect(() => {
        if (loginCount === 0) {
            return
        }
        setLoading(true)
        axios.get('https://foods-two-iota.vercel.app/api/foods')
            .then(res => setFoods(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false)
            )
        const email = getUserEmail()
        const savedCart = JSON.parse(localStorage.getItem(`cart_${email}`)) || []
        setCart(savedCart)

    }, [loginCount])

    const login = () => setLoginCount(c => c + 1)


    const logout = () => {
        localStorage.removeItem('loggedInUser')
        setLoginCount(0)
        setFoods([])
        setCart([])
    }


    const addToCart = (food, quantity) => {

        // checking if item already exists in cart
        const existingItem = cart.find(item => item.id === food.id)
        let updatedCart

        if (existingItem) {
            // if item exists then create new array with updated quantity
            updatedCart = cart.map(item =>
                item.id === food.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            )

        } else {
            // if item not in cart then add it into cart
            updatedCart = [...cart, { ...food, quantity }]
        }
        setCart(updatedCart)
        const email = getUserEmail()
        localStorage.setItem(`cart_${email}`, JSON.stringify(updatedCart))
    }

    const removeFromCart = (id) => {
        const updatedCart = cart.filter(item => item.id !== id)
        setCart(updatedCart)
        const email = getUserEmail()
        localStorage.setItem(`cart_${email}`, JSON.stringify(updatedCart))
    }

    const updateQuantity = (id, quantity) => {
        const updatedCart = cart.map(item =>
            item.id === id ? { ...item, quantity } : item
        )
        setCart(updatedCart)
        const email = getUserEmail()
        localStorage.setItem(`cart_${email}`, JSON.stringify(updatedCart))
    }
    return (
        <FoodContext.Provider value={{ foods, loading, login, logout, cart, addToCart, removeFromCart, updateQuantity }}>
            {children}
        </FoodContext.Provider>
    )
}

export const useFoods = () => useContext(FoodContext)