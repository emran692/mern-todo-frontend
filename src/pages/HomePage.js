import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TodoList from "../components/TodoList";
import API from "../api";

export default function HomePage(){
  const [email, setEmail] = useState("");

  useEffect(()=>{
    // fetch current user info from token if needed
    // We don't have a /me endpoint in this minimal backend — decode token client-side if you like
    const token = localStorage.getItem("token");
    if(token){
      try {
        // simple client decode (no verification) to show email if server included it; fallback to blank
        // If your backend returns user email on login response, you can store it in localStorage on login and read it here instead.
        const raw = token.split(".")[1];
        const decoded = JSON.parse(atob(raw));
        // decoded.id is available; if you included email in token, read it; else leave blank
      } catch(e) {}
    }
  },[]);

  const storedEmail = localStorage.getItem("email"); // optional: you can store on login
  return (
    <div className="container-panel">
      <Navbar email={storedEmail || ""} />
      <TodoList setEmail={setEmail} />
    </div>
  );
}
