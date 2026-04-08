import { useEffect, useState } from 'react'
import useApiConfig from '../services/ApiConfig'
interface GameArray {
    count: number
    next: string
    previous: string
    results: Game[]
}

interface Game {
    id: number
    name: string
    background_image: string
    released: string
    rating: number
    platforms: { platform: { name: string } }[]
}
export const Games = () => {

    const [games, setGames] = useState<Game[]>([])
    const [error, setError] = useState<Error | null>(null)
    

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const response = await useApiConfig.get<GameArray>('/games')
                console.log('Response:', response.data)
                setGames(response.data.results)
                setError(null)
            } catch (err: any) {
                console.error('Full error:', err)
                console.error('Status:', err.response?.status)
                console.error('URL:', err.config?.url)
                setError(err as Error)
            }
        }

        fetchGames()
    }, [])

    return { games, error }
   
}