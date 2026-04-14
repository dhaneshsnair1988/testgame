
import { Grid, GridItem, Heading, Image, SimpleGrid } from '@chakra-ui/react'
import { Game, Platform  } from '../hook/useGame'
import GameCard from './GameCard'
import LoadingSpinner from './LoadingSpinner'
import useData from '../hook/useData'
import { Geners } from '../hook/useGeners'
interface GameGridProps {
    selectedGeners: Geners | null;
    selectedPlatform?: Platform | null;
    sortOrder?: string | null;
    searchQuery?: string | null;
}
const GameGrid = ({ selectedGeners, selectedPlatform, sortOrder, searchQuery }: GameGridProps) => {
     
    const { data, error, isLoading } = useData<Game>('/games', { params: { genres: selectedGeners?.id, platforms: selectedPlatform?.id, ordering: sortOrder,search: searchQuery } });
       
    const skeletons =[1,2,3,4,5,6,7,8,9,10];
  return (
    <>
         {error && <p>Error fetching games: {error.message}</p>}
       {!error && 
            <SimpleGrid columns={{ base: 1, sm: 2, md: 2, lg: 3 ,xl:3}} spacing={5}  padding={10}>
             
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
