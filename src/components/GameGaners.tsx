 import useData from "../hook/useData";  
 import { Geners } from "../hook/useGeners";   
const GameGaners = () => {
const { data , error, isLoading } = useData<Geners>('/genres');

  return (
    <>
    <ul>
        {isLoading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {data.map((dat) => (
            <li key={dat.id}  >{dat.name}</li>
        ))}
        </ul>
    </>
   
  )
}

export default GameGaners
