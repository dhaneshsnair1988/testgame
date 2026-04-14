import { Button, HStack, Switch, useColorMode } from '@chakra-ui/react'
 
const SwitchColourMode = () => {
  const { colorMode, toggleColorMode } = useColorMode()
  return (
     <HStack>
         <Switch colorScheme='gray' size='sm' onChange={toggleColorMode} isChecked={colorMode === 'dark'} />
      </HStack>
  )
}

export default SwitchColourMode
