 import { HStack, Image, List,ListItem,Text } from "@chakra-ui/react";
import useData from "../hook/useData";  
 import { Geners } from "../hook/useGeners";   
import { getMediaCrop } from "../services/useMediaCrop"; 
const GameGaners = () => {
const { data , error, isLoading } = useData<Geners>('/genres');

  return (
    <>
    <List styleType={'none'} padding={5}  >
        {isLoading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {data.map((dat) => (
            <ListItem key={dat.id} paddingBottom={'10px'} >
                <HStack  >
             <Image src={ getMediaCrop(dat.image_background)} alt={dat.name} boxSize={'50px'} borderRadius={'5px'} />
             <Text fontSize={'10pl'}>{dat.name}</Text>
             </HStack>
            </ListItem>
        ))}
        </List>
    </>
   
  )
}

export default GameGaners
