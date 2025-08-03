import Card from './Card'
import {useParams} from 'react-router-dom'
import { useEffect,useState } from 'react';
import axios from 'axios';
export default function Home() {
  const {category}= useParams()
  let key="d9c2c008813f13ca94944d887d10e413"
  let endpoint="https://gnews.io/api/v4/top-headlines?apikey="+key+"&lang=en&country=in&max=9&category=";
  const [articles,setArticles]=useState([])

  useEffect(()=>{
    let url=endpoint+category;
    axios.get(url).then((res)=>setArticles(res.data.articles))
},[]);

  return (
    <div className='container py-3'>
      <h1 className='text-uppercase display-6 text-end border-bottom pb-3 border-danger border-2'> {category} News </h1>

<div className="row">
{
  articles.map((article)=>{ return <Card key={article.title} article={article}/>})
}
</div>

  
    </div>
  )
}
