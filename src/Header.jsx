import React from 'react'
import Home from './Home'
import { Link,useNavigate } from 'react-router-dom'
import { useState } from 'react'
export default function Header() {
  const categories=['general', 'world', 'nation', 'business', 'technology', 'entertainment', 'sports', 'science' , 'health']
  const[query,setQuery]=useState("")
  let navigate = useNavigate()
  function handleSubmit(e){
    e.preventDefault()
    navigate("/search/"+query)
  }
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">News App</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
      {
        categories.map((category)=>{
        return <li className="nav-item" key={category}>
          <Link className="nav-link active text-capitalize"  to={'/'+category}>{category}</Link>
          {/*to -  passing params */}
        </li>
     }) }     
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" onChange={(e)=>setQuery(e.target.value)} aria-label="Search"/>
        <button className="btn btn-outline-danger" type="submit"  onClick={handleSubmit}>Search</button>
      </form>
    </div>
  </div>
</nav>
    </>
  )
}
