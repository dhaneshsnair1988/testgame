
import { Grid, GridItem, Image, SimpleGrid } from '@chakra-ui/react'
import { Game  } from '../hook/useGame'
import GameCard from './GameCard'
import LoadingSpinner from './LoadingSpinner'
import useData from '../hook/useData'

const GameGrid = () => {
    const { data, error, isLoading } = useData<Game>('/games');
       
    const skeletons =[1,2,3,4,5,6,7,8,9,10];
  return (
    <>
        {error && <p>Error fetching games: {error.message}</p>}
       {!error && 
            <SimpleGrid columns={{ base: 1, sm: 2, md: 2, lg: 3 ,xl:5}} spacing={10}  padding={10}>
              {isLoading && skeletons.map((skeleton) =>
                 <LoadingSpinner key={skeleton} isLoading={isLoading} />)}   
                {data.map((game) => (
                    <GameCard key={game.id} {...game}  />
                ))}
            </SimpleGrid>
        }
          
    </>
  )
}

export default GameGrid
