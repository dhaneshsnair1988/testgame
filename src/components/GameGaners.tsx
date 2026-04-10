 import { Button, HStack, Image, Link, List,ListItem,Spinner,Text } from "@chakra-ui/react";
import useData from "../hook/useData";  
 import { Geners } from "../hook/useGeners";   
import { getMediaCrop } from "../services/useMediaCrop"; 
interface GameGanersProps {
    onSelectGeners: (geners: Geners) => void;
}
const GameGaners = ({ onSelectGeners }: GameGanersProps) => {
const { data , error, isLoading } = useData<Geners>('/genres');

  return (
    <>
    <List styleType={'none'} padding={5}  >
        {isLoading && <Spinner size={'lg'} margin={'auto'} /> }
        if (error) retun null;
        {data.map((dat) => (
            <ListItem key={dat.id} paddingBottom={'10px'} >
                <HStack  >
             <Image  borderEndRadius={10} src={ getMediaCrop(dat.image_background)} alt={dat.name} boxSize={'50px'} borderRadius={'5px'} />
             < Button size={'xs'} variant={'link'} onClick={() => {
                console.log('📌 Selected genre:', dat)
                onSelectGeners(dat)
             }}> {dat.name} </Button>
             </HStack>
            </ListItem>
        ))}
        </List>
    </>
   
  )
}

export default GameGaners
