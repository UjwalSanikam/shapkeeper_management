//import React, { use } from "react";
//import ReactDOM from "react-dom/client";
//import './index.css'
//import App from './App.tsx'

/*const element=(
  <div><h1>Hello,JSX!</h1>
  <p>2+2={2+2}</p></div>);
  
ReactDOM.createRoot(document.getElementById("root1")!).render(element);

function Student(){
  const name: string="Pavan";
  const course: string="Web Technologies";
  const semester: number= 3;

  return(
    <div>
      <h2>Student information</h2>
      <p style={{color:"red",backgroundColor:"yellow"}}>Name: {name}</p>
      <p>Course: {course}</p>
      <p>Semester: {semester}</p>
    </div>
  );
}
  ReactDOM.createRoot(document.getElementById("root2")!).render(<Student/>);


function StudentCard(props){
  return(
    <div>
    <h2>Student Information</h2>
    <p>Name: {props.name}</p>
    <p>Name: {props.course}</p>
    <p>Name: {props.semester}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<StudentCard name="vaibhav" course="Web Tech" 
  semester={3}/>
);*/

/*function Stuff(){
  return[
<p key='01'>Batman</p>,
<p key='02'>Ironman</p>,
<p key='03'>Spiderman</p>]
}
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<Stuff/>)*/

/*function Stuff() {
  return[
    <p key="01">Batman</p>,
    <p key="02">Ironman</p>,
    <p key="03">spiderman</p>
  ];
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Stuff />);


function App() {
  const fruits = ["Apple","Banana","Mango"];

  return (
    <ul>
      {
        fruits.map((a, index) =>(
            <li key = {index}>{a}</li>
        )
        )
      }
    </ul>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);


function Counter(){
  let count = 0;

  function handleClick(){
    count ++;
    document.getElementById("countValue").innerHTML = count;
    count;
  }
  return (
    <div>
      <h2>
        Counter: <h1 id="countValue">{count}</h1>
      </h2>
      <button onClick={handleClick}> + </button>
    </div>
  );
}
  */

/* import { useState, createContext, useContext}from 'react';
import{createRoot} from 'react-dom/client';

const UserContext=createContext();

function Component1(){
  const [user,setUser]=useState("Linus");

  return(
    <UserContext.Provider value={{user,setUser}}>
      <h1>Hello {user}!</h1>
      <Component2/>
    </UserContext.Provider>
  );
}

function Component2()
{
  return(
    <>
    <h1>Component 2</h1>
    <Component3/>
    </>
  );
}

function Component3(){
  const user= useContext(UserContext);
  return(
    <>
    <h1>Component 3</h1>
    <h2>{`Hello ${user} again!`}</h2>
    </>
  );
}

const root=createRoot(document.getElementById("root"));
root.render(<Component1/>); */

/*import React, {useState, useEffect, useReducer} from "react";
import ReactDOM from "react-dom/client";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return {age: state.age + 1};
    case "decrement":
      return {age: state.age - 1};
    case "reset":
      return {age: state.age=19};
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, {age: 19});
  return(
    <div>
      <p> Age: {state.age}</p>
      <button onClick={() => dispatch({type: "increment"})}>+</button>
      <button onClick={() => dispatch({type: "decrement"})}>-</button>
      <button onClick={() => dispatch({type: "reset"})}>Reset</button>
    </div>
  );
}
const root1 = ReactDOM.createRoot(document.getElementById("root1"));
root1.render(<Counter/>);

function MyForm(){
  const[name,setName]=useState("");

  return(
    <form>
      <label>Enter your name:
        <input
        type="text"
        value={name}
        onChange={ (e)=> setName(e.target.value)}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<MyForm />); */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";


function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function Contact() {
  return <h1>Contact Page</h1>;
}

function App(){
  return(
    <BrowserRouter>
      <nav>
        <NavLink to="/">Home</NavLink> | <NavLink to="/about">About</NavLink> | <NavLink to="/contact">Contact</NavLink>
      </nav>
      <Routes>
        <Route path = "/" element={<Home />} />
        <Route path = "/about" element={<About />} />
        <Route path = "/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);

