 import useGener from "../data/useGener"
export interface Geners {
    id: number
    name: string
    image_background: string
     
}

 const useGeners = () => {
const data = useGener
return { data,error:null, isLoading:null}

    
    }
  export default useGeners;
 