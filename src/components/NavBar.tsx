import { HStack, Image, Text } from '@chakra-ui/react'
import React from 'react'
import logo from '../assets/logo.webp'
import SwitchColourMode from '../SwitchColourMode'
import { px } from 'framer-motion'

const NavBar = () => {
  return (
    <>
    <HStack justifyContent={'space-between'} padding={10}>
        <Image src={logo} boxSize='50px' />
        <Text> Game DEV</Text>
           <SwitchColourMode />
      </HStack>
    </>
  )
}

export default NavBar
