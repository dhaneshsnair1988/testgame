import { Card, CardBody, CardHeader, Heading, HStack, Image, Text } from '@chakra-ui/react'
 
import PlatformIcons from './PlatformIcons';
import GameRating from './GameRating';
import { getMediaCrop } from '../services/useMediaCrop';
import GameCardContainer from './GameCardContainer';
 

interface Game {
    id: number;
    name: string;
    background_image: string;
    metacritic: number;
    platforms: { platform: { id: string; name: string; image_background: string; slug: string } }[];
}
const GameCard = (game: Game) => {
  return (
    <GameCardContainer>
        
        <Image src={getMediaCrop(game.background_image)} alt={game.name}   />
        <CardBody>
            <Heading fontSize={{ base: "10px", md: "12px", lg: "14px", xl: "16px" }} size="md">{game.name}</Heading>
            <HStack justifyContent={'space-between'} marginTop={2}>
            <PlatformIcons platforms={game.platforms} />
             <GameRating rating={game.metacritic} />
            </HStack>
        </CardBody>
    </GameCardContainer>
  )
}

export default GameCard
