import { Card, CardBody, CardHeader, Heading, HStack, Image, Text } from '@chakra-ui/react'
import { Game } from '../hook/useGame';
import PlatformIcons from './PlatformIcons';
import GameRating from './GameRating';
import { getMediaCrop } from '../services/useMediaCrop';
import GameCardContainer from './GameCardContainer';
import RatingGame from './RatingGame';
const GameCard = (game: Game) => {
  return (
    <GameCardContainer>
        
        <Image src={getMediaCrop(game.background_image)} alt={game.name}   />
        <CardBody>
           <HStack justifyContent={'space-between'} marginTop={2}>
            <PlatformIcons platforms={game.platforms} />
             <GameRating rating={game.metacritic} />
            </HStack>
            <Heading marginTop={5} fontSize={{ base: "10px", md: "12px", lg: "14px", xl: "16px" }} size="md">{game.name}</Heading>
           <RatingGame rating={game.rating} />
        </CardBody>
    </GameCardContainer>
  )
}

export default GameCard
