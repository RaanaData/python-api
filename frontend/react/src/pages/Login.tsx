import React, { useEffect, useState } from "react";

const loginUser = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoggedIn, setLoggedIn] = useState('')

    useEffect(() => {
        const storeUser = localStorage.getItem()
    })

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();

        localStorage.setItem("user_id", email);
        
    }
}