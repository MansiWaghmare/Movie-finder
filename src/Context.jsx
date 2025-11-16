import React, { useContext, useEffect, useState } from "react";


const API_URL = `http://www.omdbapi.com/?apikey=54a31fef&s`
const AppContext = React.createContext();
const AppProvider = ({children}) => {
    const[isLoading, setLoading] = useState(true);
    const[movie,setMovie] = useState([]);
    const[isError, setIsError] = useState({show: "false", msg: " "});
    const[query, setQuery] = useState("Titanic")
    const getMovies = async(url)=>{
        try{
            const res = await fetch(url);
            const data = await res.json();
            console.log(data);
            if(data.Response === "True"){
                setMovie(data.Search);
                setLoading(false);
            }else{
                setIsError({
                    show: true,
                    msg: data.Error,
                })
            }
        }
        catch(error){
            console.log(error);
            setIsError({
                show: true,
                msg: "Something went wrong"
            });
            setLoading(false);
        }
    };
    useEffect(()=>{
        getMovies(`${API_URL}&s=${query}`);
    },[query])


    return <AppContext.Provider value={{isLoading, isError, movie, query, setQuery}}>{children}</AppContext.Provider>
};
const useGlobalContext = () =>{
    return useContext(AppContext);
};

export {AppContext, AppProvider, useGlobalContext};