import { HStack, Image, Text } from '@chakra-ui/react'
import React from 'react'
import logo from '../assets/logo.webp'
import SwitchColourMode from '../SwitchColourMode'
import { px } from 'framer-motion'
import SearchBox from './SearchBox'
interface NavBarProps {
    handleGameD: (value: string) => void;
}
const NavBar = ({ handleGameD }: NavBarProps) => {
  return (
    <>
    <HStack  width={"100%"} padding={10}>
        <Image src={logo} boxSize='50px' />
       <SearchBox handleSearch={(value) => handleGameD(value)} />
        <SwitchColourMode />
      </HStack>
    </>
  )
}

export default NavBar
