import axios from "axios";

 export default axios.create({
        baseURL: 'https://rawg.io/api',
        params: {   
            key: '7ca732eb659b4114ad416b763eec82a4'
        }
    })
 

 