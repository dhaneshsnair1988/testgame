import { Badge, Box } from '@chakra-ui/react';
import React from 'react'

interface GameRatingProps {
    rating: number;
}

const GameRating = ({ rating }: GameRatingProps) => {

  return (
   <>
    <Badge colorScheme={rating < 90 ? "yellow.900" : "green"}  >
        {rating}
    </Badge>
     </>
  )
}

export default GameRating
