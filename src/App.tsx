 
 import { Grid, GridItem, Image, Show } from '@chakra-ui/react'
import NavBar from './components/NavBar' 
import GameGrid from './components/GameGrid'
import GameGaners from './components/GameGaners'
function App() {
   

  return (
       <>
       <Grid templateAreas={{
        base:`"nav" "main"`,
        lg:`"nav nav" "aside main"`
       }}>
        <GridItem area={'nav'}    >
          <NavBar />
        
        </GridItem>
        <Show above={'lg'}>
        <GridItem area={'aside'} hideBelow={'lg'}><GameGaners /></GridItem>
        </Show>

        <GridItem area={'main'} ><GameGrid /></GridItem>
         </Grid>
       </>
     
  )
}

export default App
