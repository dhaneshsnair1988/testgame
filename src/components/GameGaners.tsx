 import useGeners from "../hook/useGeners"
const GameGaners = () => {
const { geners, error, isLoading } = useGeners();

  return (
    <>
    <ul>
        {isLoading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {geners.map((gener) => (
            <li key={gener.id}  >{gener.name}</li>
        ))}
        </ul>
    </>
   
  )
}

export default GameGaners
