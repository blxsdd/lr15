"use client";
import {useState} from "react";
export default function Counter({userCount=0}){const [count,setCount]=useState(0);return <div className="flex flex-wrap items-center gap-4"><p>Users received by the server: <strong>{userCount}</strong></p><button className="btn" onClick={()=>setCount(c=>c+1)}>Client counter: {count}</button></div>}
