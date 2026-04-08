import { Card, CardBody, CardHeader, Heading, Image } from '@chakra-ui/react'
import { Games } from '../hook/useGame'
interface Game {
    id: number;
    name: string;
    background_image: string;
}
const GameCard = (game: Game) => {
  return (
    <Card borderRadius={10} overflow={'hidden'}>
        
        <Image src={game.background_image} alt={game.name}   />
        <CardBody>
            <Heading fontSize={{ base: "12px", md: "14px", lg: "16px", xl: "18px" }} size="md">{game.name}</Heading>
        </CardBody>
    </Card>
  )
}

export default GameCard
