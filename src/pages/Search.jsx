import { useState } from "react";
import { useEffect } from "react";
import {useParams} from "react-router-dom";
import {toast} from 'sonner'
import {useNavigate} from 'react-router-dom';
import {Link} from 'react-router-dom';
import ResultCard from "../components/resultCard";

function Search(){
  const {query} = useParams();
  const [isLoading,setisLoading] = useState(true);
  const navigate = useNavigate();
  const [searchResults, setSearchResults] = useState([]);
  useEffect(()=>{
    async function handleSearch(){
      try{
        setisLoading(true);
        const url = `https://dummyjson.com/products/search?q=${query}`;
        const response = await fetch(url);
        
        if(!response.ok) throw new Error(`Error OCcured`);
        const data = await response.json();
        setSearchResults(data.products);
        setisLoading(false);
      }
      catch(error){
        console.log(error);
        setisLoading(false)
        return toast.error(error.message);
      }
    }
    handleSearch();
  },[query])


  return(
    <Link to={`/details/${result.id}`} >
    <div className="flex flex-wrap gap-10 items-center justify-center">
      {
         searchResults?.length > 0 ? searchResults.map((result)=>{
          return(
          <div className="bg-amber-400 flex flex-col w-50 items-center justify-center">
            <img className="object-contain " src={result.images[0]} alt={result.title} />
            <span>{result.title}</span>
            <span>{result.id}</span>
          </div>)
         }) : <div>No </div>
        
      }
    </div></Link>
    
  )
}
export default Search;