import { useEffect, useState } from "react";
import { toast } from "sonner";
import {useNavigate} from 'react-router-dom';
import { memo } from "react";
import { useRef } from "react";
import { Search } from "lucide-react";
import { SearchCheck } from "lucide-react";

const SearchBar = memo (function SearchBar() {
  // const {setSearchResults, isLoading, setIsLoading} = props;
  const [searchTerm, setSearchTerm] = useState("");
  // const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(()=>{
    inputRef?.current?.focus();
  },[])

  function handleInputChange() {
    // const query = event.target.value;
    const query = inputRef.current?.value;
    setSearchTerm(query);
  }

  function handleSearch(){
    return navigate(`/search/${searchTerm}`);
  }

  // async function handleSearch() {
  //   if (searchTerm === "") {
  //     return toast.warning("Search term is required.");
  //   }

  //   try {
  //     setIsLoading(true);
  //     const url = `https://dummyjson.com/products/search?q=${searchTerm}`;
  //     const response = await fetch(url);

  //     if (!response.ok) throw new Error("Error occurred! ");

  //     const data = await response.json();
  //     setSearchResults(data.products);

  //     setIsLoading(false);
  //   } catch (error) {
  //     console.log(error);

  //     setIsLoading(false);
  //     return toast.error(error.message);
  //   }
  // }

  return (
    <div
      className="border border-gray-700 bg-neutral-900 text-white flex items-center rounded-2xl 
                  transition hover:shadow-lg shadow-white/10 "
    >
      <button
        className=" border-r border-gray-700 px-4 py-2 rounded-l-2xl bg-neutral-800 
             hover:bg-gray-700 transition text-white font-medium"
        onClick={handleSearch}
      >Search
      </button>

      {/* <Search className=''/> */}

      <input 
        ref={inputRef}
        type="text"
        value={searchTerm}
        onChange={handleInputChange}
        placeholder="What are you looking for ?"
        className="p-2 bg-transparent placeholder-gray-400 text-white focus:outline-none text-sm w-full"
      />
    </div>
  );
})

export default SearchBar;