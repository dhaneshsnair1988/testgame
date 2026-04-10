 
 import { Grid, GridItem, Image, Show } from '@chakra-ui/react'
import NavBar from './components/NavBar' 
import GameGrid from './components/GameGrid'
import GameGaners from './components/GameGaners'
import { useState } from 'react';
import { Geners } from './hook/useGeners';

function App() {
   const [selectedGeners, setSelectedGeners] = useState<Geners | null>(null);
   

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
        
        </GridItem>
        <Show above={'lg'} >
        <GridItem padding={5}  area={'aside'} hideBelow={'lg'}>
          <GameGaners onSelectGeners={(geners) => setSelectedGeners(geners)} pickedGeners={selectedGeners} /></GridItem>
        </Show>

        <GridItem area={'main'} ><GameGrid  selectedGeners={selectedGeners ? selectedGeners : null} /></GridItem>
         </Grid>
       </>
     
  )
}

export default App
