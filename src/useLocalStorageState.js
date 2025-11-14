import { useState, useEffect} from "react";

export function useLocaleStorageState(initialState, key){
    const [value, setValue] = useState(function () {
        const storedValue = localStorage.getItem(key)
        const parsedValue = JSON.parse(storedValue)
        return parsedValue ? parsedValue.filter((movie) => movie !== null) : initialState;
      });

      useEffect(function () {
        localStorage.setItem(key, JSON.stringify(value))

      }, [value, key])

      return [value, setValue]
    
}