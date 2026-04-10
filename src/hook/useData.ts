
import { useState, useEffect } from 'react';
import ApiConfig from '../services/ApiConfig';
import { AxiosRequestConfig } from 'axios';
 
interface DataResponse<T> {
    results: T[]
}
// ✅ Better - only what you need
interface UseDataOptions {
    params?: Record<string, any>;
}

const useData =<T> (endpoint: string, requestOptions?: UseDataOptions) => {
        const [data, setData] = useState<T[]>([])
        const [error, setError] = useState<Error | null>(null)
        const [isLoading, setIsLoading] = useState(false);
        
        useEffect(() => {
            const fetchData = async () => {
                setIsLoading(true); 
                try {
                    
                    const response = await ApiConfig.get<DataResponse<T>>(endpoint, { params: requestOptions?.params } as AxiosRequestConfig);
                     
                    setData(response.data.results)
                    setError(null)
                    setIsLoading(false);
                }catch (err: any) {
                     setError(err as Error)
                    setIsLoading(false);
                }
            }

            fetchData()
        }, [endpoint,requestOptions?.params ? JSON.stringify(requestOptions.params) : null]) // Re-run when endpoint or genre changes

        return { data, error, isLoading }
    

}
export default useData;