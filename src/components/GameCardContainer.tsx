import { Box, Card } from '@chakra-ui/react'
import { ReactNode } from 'react'
const GameCardContainer = ({ children }: { children: ReactNode }) => {
  return (
    <Card borderRadius={10} overflow={'hidden'}>
       {children}
    </Card>
  )
}

export default GameCardContainer
