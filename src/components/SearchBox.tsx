import { Input, InputGroup, InputLeftElement } from '@chakra-ui/react'
import { SearchIcon } from '@chakra-ui/icons'
import React from 'react'
interface SearchBoxProps {
    handleSearch: (value: string) => void;
}
const SearchBox: React.FC<SearchBoxProps> = ({ handleSearch }) => {
 


  return (
    <>
    <InputGroup   >
      <InputLeftElement pointerEvents="none">
        <SearchIcon color="gray.400" />
      </InputLeftElement>
      <Input
      name='search'
      width={{ base: '100%' , md: '200px', lg: '300px','xl':'100%' }}
        type="text"
        placeholder="Search..."
        focusBorderColor="blue.500"
        borderRadius="md"
        onKeyUp={(e)=>{
            handleSearch((e.target as HTMLInputElement).value);
        }}
      />
    </InputGroup>
    </>
  )
}

export default SearchBox
