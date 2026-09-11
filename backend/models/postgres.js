import { Pool } from 'pg'

const pool = new Pool({
   host:'localhost',
   port:5432,
   user:'postgres',
   password:'selbin04',
   database:'restaurant-db',
})

export default pool;
