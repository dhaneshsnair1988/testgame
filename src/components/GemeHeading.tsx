import { Heading } from '@chakra-ui/react'
import React from 'react'
interface GameHeadingProps {
    selectedGeners: string
    seletctedPlatform: string
}
const GameHeading = ({ selectedGeners, seletctedPlatform }: GameHeadingProps) => {
  return (
    <Heading fontSize={'20px'}  size='lg' paddingLeft={10} marginY={5}>
      {selectedGeners} {seletctedPlatform} Games
    </Heading>
  )
}

export default GameHeading
