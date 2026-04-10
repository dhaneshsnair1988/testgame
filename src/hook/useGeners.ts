
import { useState, useEffect } from 'react';
import ApiConfig from '../services/ApiConfig';
interface Geners {
    id: number
    name: string
    slug: string
    games_count: number
    image_background: string
}
interface GenersResponse {
    results: Geners[]
}

const useGeners = () => {
        const [geners, setGeners] = useState<Geners[]>([])
        const [error, setError] = useState<Error | null>(null)
        const [isLoading, setIsLoading] = useState(false);
        useEffect(() => {
            const fetchGeners = async () => {
                setIsLoading(true); 
                try {
                    const response = await ApiConfig.get<GenersResponse>('/genres')
                    console.log('Response:', response.data)
                    setGeners(response.data.results)
                    setError(null)
                    setIsLoading(false);
                }catch (err: any) {
                    console.error('Full error:', err)
                    console.error('Status:', err.response?.status)
                    console.error('URL:', err.config?.url)
                    setError(err as Error)
                    setIsLoading(false);
                }
            }

            fetchGeners()
        }, [])

        return { geners, error, isLoading }
    

}
export default useGeners;