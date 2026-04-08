import React from 'react'
import { Card, CardBody, HStack, Skeleton, SkeletonText } from '@chakra-ui/react';

const LoadingSpinner = ({ isLoading }: { isLoading: boolean }) => {
   
  if (isLoading) {
  return (
    <Card borderRadius={10} overflow={'hidden'}>
      <Skeleton height="150px" width="300px" />
      <CardBody>
        <SkeletonText noOfLines={1} spacing={2} skeletonHeight="6" mb={4} />
        <HStack justifyContent={'space-between'} marginTop={2}>
          <Skeleton height="20px" width="80px" borderRadius="4px" />
          <Skeleton height="20px" width="50px" borderRadius="4px" />
        </HStack>
      </CardBody>
    </Card>
  );
}
return null;
}

export default LoadingSpinner
