import { Heading } from '@chakra-ui/react'
import React from 'react'
interface GameHeadingProps {
    selectedGeners: string
    seletctedPlatform: string
}
const GameHeading = ({ selectedGeners, seletctedPlatform }: GameHeadingProps) => {
  return (
    <Heading as='h1' size='lg'>
      {selectedGeners} {seletctedPlatform} Games
    </Heading>
  )
}

export default GameHeading
