 
 import { Grid, GridItem, HStack, Image, Show, space, Spacer, TagLeftIcon } from '@chakra-ui/react'
import NavBar from './components/NavBar' 
import GameGrid from './components/GameGrid'
import GameGaners from './components/GameGaners'
import { useState } from 'react';
import { Geners } from './hook/useGeners';
import PlatformList from './components/PlatformList';
import { Platform } from './hook/useGame';
import SortSelector from './components/SortSelector';

function App() {
   const [selectedGeners, setSelectedGeners] = useState<Geners | null>(null);
   const [seletctedPlatform, setSelectedPlatform] = useState<Platform | null>(null);
   const [sortOrder, setSortOrder] = useState<string>('');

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
          <NavBar />
          <HStack><Spacer />
          <PlatformList onSelectPlatform={(platform) => setSelectedPlatform(platform)} 
          seletctedPlatform={seletctedPlatform}
          />
          
          <SortSelector handelChange={handelChange} selectedSortOrder={sortOrder} />
          </HStack>

        </GridItem>
        <Show above={'lg'} >
        <GridItem padding={5}  area={'aside'} hideBelow={'lg'}>
          <GameGaners onSelectGeners={(geners) => setSelectedGeners(geners)} pickedGeners={selectedGeners} /></GridItem>
        </Show>

        <GridItem area={'main'} ><GameGrid  selectedGeners={selectedGeners ? selectedGeners : null} 
              selectedPlatform={seletctedPlatform ? seletctedPlatform : null}
               sortOrder={sortOrder ? sortOrder : null} /></GridItem>
         </Grid>
       </>
     
  )
}

export default App
