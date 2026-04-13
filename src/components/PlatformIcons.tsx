import { HStack, Icon, Tooltip } from "@chakra-ui/react"
import { Platform } from "../hook/useGame"
import { FaWindows, FaAndroid, FaPlaystation, FaXbox, FaLinux, FaApple, FaGamepad } from 'react-icons/fa'
import { IconBase, IconType } from "react-icons"
 

interface PlatformIconsProps {
    platforms: Platform[]
}

const platformIconMap: { [key: string]: IconType } = {
    'pc': FaWindows,
    'android': FaAndroid,
    'ps-vita': FaPlaystation,
    'playstation4': FaPlaystation,
    'playstation3': FaPlaystation,
    'playstation5': FaPlaystation,
    'xbox360': FaXbox,
    'xbox-one': FaXbox,
    'xbox-series-x': FaXbox,
    'nintendo-switch': FaXbox,
    'linux': FaLinux,
    'macos': FaApple,
    'ios': FaApple,
}

const PlatformIcons = ({ platforms }: PlatformIconsProps) => {
   
    if (!platforms || platforms.length === 0) {
        return null; // Return null if there are no platforms to display
    }
  return (
    <HStack spacing={2} marginTop={1} flexWrap="wrap"  >
        {platforms.map((platform) => (
<Icon  as={platformIconMap[platform.platform.slug] || FaGamepad} key={platform.platform.id}  boxSize={4} color={'gray.500'} />
          ))}
    </HStack>
  )
}

export default PlatformIcons
