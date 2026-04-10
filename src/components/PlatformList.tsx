import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
 
} from "@chakra-ui/react";
 

import useData from '../hook/useData'
import { Platform } from '../hook/useGame';
 
interface PlatformListProps {
    onSelectPlatform: (platform: Platform) => void;
    seletctedPlatform?: Platform | null;
}   
const PlatformList = ({ onSelectPlatform, seletctedPlatform}: PlatformListProps) => {
  const { data, error, isLoading } = useData<Platform>('/platforms/lists/parents');

  if (error) return null;
  return (
    <>
  
        <Menu>
      <MenuButton as={Button}  rightIcon={<span>▼</span>} >
        
       {seletctedPlatform?.name || 'Select Platform'}
      </MenuButton>
      <MenuList>
        <MenuItem onClick={() => onSelectPlatform([] as unknown as Platform)} >
          All Platforms
        </MenuItem>
        {data.map((platform) => (
          <MenuItem  key={platform.id} onClick={() => onSelectPlatform(platform)} >
            {platform.name}
     </MenuItem>
        ))}
         
         
      </MenuList>
    </Menu>
    </>
  )
}

export default PlatformList
