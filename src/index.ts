import {main} from "./server"
import config from "config";


const port = Number(process.env.PORT) || Number(config.get<number>("PORT") || 5001);


main()
.then(app=>{
    setTimeout(() => {
        app.listen({ port: port }, (err, address) => {
            if (err) {
                console.error(err)
                process.exit(1)
            }
            console.log(`Server listening at ${address}`)
            // app.log.info(`Server listening at ${address}`)
        })
    }, 5000);
})