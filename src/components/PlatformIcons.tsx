import { HStack, Icon, Tooltip } from "@chakra-ui/react"
import { Platform } from "../hook/useGame"
import { FaWindows, FaAndroid, FaPlaystation, FaXbox, FaLinux, FaApple, FaGamepad } from 'react-icons/fa'
import { IconBase, IconType } from "react-icons"
 

interface PlatformIconsProps {
    platforms: Platform[]
}

const platformIconMap: { [key: string]: IconType } = {
    'pc': FaWindows,
    'windows': FaWindows,
    'android': FaAndroid,
    'ps-vita': FaPlaystation,
    'playstation': FaPlaystation,
    'ps': FaPlaystation,
    'playstation3': FaPlaystation,
    'playstation4': FaPlaystation,
    'playstation5': FaPlaystation,
    'xbox': FaXbox,
    'xbox360': FaXbox,
    'xbox-one': FaXbox,
    'xbox-series-x': FaXbox,
    'xbox-series-s': FaXbox,
    'nintendo': FaXbox,
    'nintendo-switch': FaXbox,
    'linux': FaLinux,
    'mac': FaApple,
    'macos': FaApple,
    'ios': FaApple,
    'web': FaGamepad,
}

const PlatformIcons = ({ platforms }: PlatformIconsProps) => {
  if (!platforms || platforms.length === 0) {
    return null
  }
  
  return (
    <HStack spacing={2} marginTop={1} flexWrap="wrap"  >
        {platforms.map((platform, index) => (
<Icon  as={(platformIconMap[(platform as any).platform?.slug] || FaGamepad) as any} key={index}  boxSize={4} color={'gray.500'} />
          ))}
    </HStack>
  )
}

export default PlatformIcons
