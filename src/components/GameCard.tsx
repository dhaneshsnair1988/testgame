import { Card, CardBody, CardHeader, Heading, Image, Text } from '@chakra-ui/react'
 
import PlatformIcons from './PlatformIcons';

interface Game {
    id: number;
    name: string;
    background_image: string;
    platforms: { platform: { id: string; name: string; image_background: string; slug: string } }[];
}
const GameCard = (game: Game) => {
  return (
    <Card borderRadius={10} overflow={'hidden'}>
        
        <Image src={game.background_image} alt={game.name}   />
        <CardBody>
            <Heading fontSize={{ base: "12px", md: "14px", lg: "16px", xl: "18px" }} size="md">{game.name}</Heading>
            <PlatformIcons platforms={game.platforms} />
        </CardBody>
    </Card>
  )
}

export default GameCard
