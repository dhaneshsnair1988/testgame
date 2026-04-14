import { HStack, Icon } from "@chakra-ui/react"
import { FaHeart } from "react-icons/fa"

interface RatingGameProps {
  rating: number
  maxRating?: number
}

const RatingGame = ({ rating, maxRating = 5 }: RatingGameProps) => {
  return (
    <HStack spacing={1} marginY={5}>
      {Array.from({ length: maxRating }).map((_, index) => (
        <Icon
          key={index}
          as={FaHeart as any}
          color={index < rating ? "red.500" : "gray.300"}
          boxSize={4}
        />
      ))}
    </HStack>
  )
}

export default RatingGame
