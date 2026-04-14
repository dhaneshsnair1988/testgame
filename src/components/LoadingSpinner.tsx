import React from 'react'
import { Card, CardBody, HStack, Skeleton, SkeletonText } from '@chakra-ui/react';
import GameCardContainer from './GameCardContainer';

const LoadingSpinner = ({ isLoading }: { isLoading: boolean }) => {
   
  if (isLoading) {
  return (
    <GameCardContainer>
      <Skeleton height="200px" width="100%" />
      <CardBody>
        <SkeletonText noOfLines={1} spacing={2} skeletonHeight="6" mb={4} />
        <HStack justifyContent={'space-between'} marginTop={2}>
          <Skeleton height="20px" width="80px" borderRadius="4px" />
          <Skeleton height="20px" width="50px" borderRadius="4px" />
          <Skeleton height="20px" width="30px" borderRadius="4px" />
        </HStack>
      </CardBody>
    </GameCardContainer>
  );
}
return null;
}

export default LoadingSpinner
