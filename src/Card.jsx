import React from 'react'
import { Link } from 'react-router-dom'
export default function Card({article}) {

  return (
    <>
    <div className='col-md-4 mb-3'>
    <div className="card" >
  <img src={article.image} className="card-img-top" alt="..." height={"250px"}/>
  <div className="card-body">
    <h5 className="card-title">{article.title}</h5>
    <p className="card-text">{article.content}</p>
    <a href={article.url} className="btn btn-primary" target='_blank'>Read Full News</a>
  </div>
</div>
</div>
    </>
  )
}
