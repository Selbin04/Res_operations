import dotenv from 'dotenv'

if(process.env.NODE_ENV !== 'prod'){
    const config = `./.env.${process.env.NODE_ENV}`
    dotenv.config({path: config})
    console.log(`Loaded ${config} file`)
    console.log(`NODE_ENV: ${process.env.NODE_ENV}`)

}else{
    dotenv.config({path: './.env'})
}

export const PORT = process.env.PORT;