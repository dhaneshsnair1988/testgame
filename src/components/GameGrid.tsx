import React, { useEffect, useState } from 'react'
import { Grid, GridItem, Image } from '@chakra-ui/react'
import { Games } from '../hook/useGame'

const GameGrid = () => {
    const { games, error } = Games()

  return (
    <>
        {error && <p>Error fetching games: {error.message}</p>}
       {!error && <Grid  templateColumns="repeat(auto-fill, minmax(260px, 1fr))" gap={6}>
            {games.map((game) => (
                <GridItem key={game.id}>
                    <p>{game.name}</p>
                     <Image src={game.background_image} alt={game.name} boxSize="200px" objectFit="cover" />
                </GridItem>
            ))}
        </Grid>}
    </>
  )
}

export default GameGrid
