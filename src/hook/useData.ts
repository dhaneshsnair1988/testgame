
import { useState, useEffect } from 'react';
import ApiConfig from '../services/ApiConfig';
 
interface DataResponse<T> {
    results: T[]
}

const useData =<T> (endpoint: string) => {
        const [data, setData] = useState<T[]>([])
        const [error, setError] = useState<Error | null>(null)
        const [isLoading, setIsLoading] = useState(false);
        useEffect(() => {
            const fetchData = async () => {
                setIsLoading(true); 
                try {
                    const response = await ApiConfig.get<DataResponse<T>>(endpoint) // Replace with your actual endpoint
                    console.log('Response:', response.data)
                    setData(response.data.results)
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

            fetchData()
        }, [])

        return { data, error, isLoading }
    

}
export default useData;