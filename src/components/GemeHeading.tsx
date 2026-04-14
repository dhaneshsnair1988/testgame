import { Heading } from '@chakra-ui/react'
import React from 'react'
interface GameHeadingProps {
    selectedGeners: string
    seletctedPlatform: string
}
const GameHeading = ({ selectedGeners, seletctedPlatform }: GameHeadingProps) => {
  return (
    <Heading as='h1' size='lg' paddingLeft={10} marginY={5}>
      {selectedGeners} {seletctedPlatform} Games
    </Heading>
  )
}

export default GameHeading
