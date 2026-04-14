import { HStack, Icon } from "@chakra-ui/react"
import { IoHeart } from "react-icons/io5"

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
          as={IoHeart}
          color={index < rating ? "red.500" : "gray.300"}
          boxSize={4}
        />
      ))}
    </HStack>
  )
}

export default RatingGame
