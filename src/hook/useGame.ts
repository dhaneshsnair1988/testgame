import useData from './useData'
interface GameArray {
    count: number
    next: string
    previous: string
    results: Game[]
}

export interface PlatformInfo {
        id: string
        name: string
        image_background: string
        slug: string
}

export interface Platform {
        platform: PlatformInfo
}

export interface Game {
    id: number
    name: string
    background_image: string
    released: string
    rating: number
    metacritic: number
    platforms: Platform[]
    
} 
// const useGame = () => { useData<Game>('/game') }
// export default useGame;