 
 import { Grid, GridItem, Heading, HStack, Image, Show, space, Spacer, TagLeftIcon } from '@chakra-ui/react'
import NavBar from './components/NavBar' 
import GameGrid from './components/GameGrid'
import GameGaners from './components/GameGaners'
import { useState } from 'react';
import { Geners } from './hook/useGeners';
import PlatformList from './components/PlatformList';
import { Platform } from './hook/useGame';
import SortSelector from './components/SortSelector';
import SearchBox from './components/SearchBox';
import GameHeading from './components/GemeHeading';

function App() {
   const [selectedGeners, setSelectedGeners] = useState<Geners | null>(null);
   const [seletctedPlatform, setSelectedPlatform] = useState<Platform | null>(null);
   const [sortOrder, setSortOrder] = useState<string>('');
   const [searchQuery, setSearchQuery] = useState<string>('');

   const handelChange = (value: string) => {
    setSortOrder(value);
   }

  return (
       <>
       <Grid templateAreas={{
        base:`"nav" "   main"`,
        lg:`"nav nav" "aside main"`
       }}
       templateColumns={{
        base:'1fr',
        lg:'200px 1fr'
       }}>
        <GridItem area={'nav'}    >
          
          <NavBar handleGameD={(value) => setSearchQuery(value)} />
          
          
          <HStack>
            <Spacer />
            <SortSelector handelChange={handelChange} selectedSortOrder={sortOrder} />
              
          <PlatformList onSelectPlatform={(platform) => setSelectedPlatform(platform)} 
          seletctedPlatform={seletctedPlatform}
          />
          
          
          </HStack>

        </GridItem>
        <Show above={'lg'} >
        <GridItem padding={5}  area={'aside'} hideBelow={'lg'}>
          <GameGaners onSelectGeners={(geners) => setSelectedGeners(geners)} pickedGeners={selectedGeners} /></GridItem>
        </Show>

        <GridItem area={'main'} >
           <GameHeading     selectedGeners={selectedGeners? selectedGeners.name : ' ' }  seletctedPlatform={seletctedPlatform ? seletctedPlatform.name : ' '} />
          <GameGrid  selectedGeners={selectedGeners ? selectedGeners : null} 
              selectedPlatform={seletctedPlatform ? seletctedPlatform : null}
               sortOrder={sortOrder ? sortOrder : null} 
               searchQuery={searchQuery ? searchQuery : null} /></GridItem>
         </Grid>
       </>
     
  )
}

export default App
