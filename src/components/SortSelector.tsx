import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
 
} from "@chakra-ui/react";
 
interface SortSelectorProps {
    handelChange: (value: string) => void;
    selectedSortOrder?: string | null;
}
const SortSelector = ({ handelChange, selectedSortOrder }: SortSelectorProps) => {
    const sortOptions = [
        { value: '', label: 'Relevance' },
        { value: '-added', label: 'Date Added' },
        { value: 'name', label: 'Name' },
        { value: '-released', label: 'Release Date'
         },
    ];

  return (
    <>
      <Menu>
            <MenuButton as={Button}  rightIcon={<span>▼</span>} >
              
             { selectedSortOrder ? sortOptions.find(option => option.value === selectedSortOrder)?.label : 'Order By'}
            </MenuButton>
            <MenuList>
              {sortOptions.map((option) => (
                <MenuItem onClick={() => handelChange(option.value)} key={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </MenuList>
          </Menu>
    </>
  )
}

export default SortSelector
