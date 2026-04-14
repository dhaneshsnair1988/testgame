 import { Button, Heading, HStack, Image, Link, List,ListItem,Spinner,Text } from "@chakra-ui/react";
import useData from "../hook/useData";  
 import useGeners, { Geners } from "../hook/useGeners";   
import { getMediaCrop } from "../services/useMediaCrop"; 
import useGener from "../data/useGener";
interface GameGanersProps {
    onSelectGeners: (geners: Geners) => void;
    pickedGeners?: Geners | null;
}
const GameGaners = ({ onSelectGeners, pickedGeners }: GameGanersProps) => {
const { data , error, isLoading } = useGeners();

  return (
    <>
    <Heading  fontSize={'20px'}>Geners</Heading>
    <List styleType={'none'} padding={5}  >
        {isLoading && <Spinner size={'lg'} margin={'auto'} /> }
        if (error) retun null;
        {data.map((dat) => (
            <ListItem key={dat.id} paddingBottom={'10px'} >
                <HStack  >
             <Image  borderEndRadius={10} src={ getMediaCrop(dat.image_background)} alt={dat.name} boxSize={'50px'} borderRadius={'5px'} />
             <Button flex={'inline'} 
             color={dat.id===pickedGeners?.id ? 'red.500' : 'black'}
             _dark={{ color: dat.id===pickedGeners?.id ? 'red.400' : 'gray.400' }}
             size={'xs'} variant={'link'} onClick={() => {  onSelectGeners(dat)
             }} > {dat.name} </Button>
             </HStack>
            </ListItem>
        ))}
        </List>
    </>
   
  )
}

export default GameGaners
