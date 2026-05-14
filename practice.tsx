import React from "react";
import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
function practice() {
    const [name, setName] = useState("Loading....");
    useEffect(() => {
        setTimeout(() => {
            setName("Harshit")
        }, 3000)
    }, [])
    return <h1>My Name is {name}</h1>
}
