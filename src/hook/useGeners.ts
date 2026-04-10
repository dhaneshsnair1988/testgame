import useData from "./useData"

export interface Geners {
    id: number
    name: string
     
}
const useGeners = () => { useData<Geners>('/genres') }
export default useGeners;
 