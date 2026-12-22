

 import { db } from '#lib/server/db.js'
export async function load({ url }) {
    const q = url.searchParams.get('q');
 let sql = 'SELECT * FROM `products` WHERE 1 = 1'; 
 const values = [];
 if (q) {
    sql += ' AND `name` LIKE ?';
    values.push('%' + q + '%');
 }
 
    const [products] = await db.query(sql, values)
    'SELECT `id`,`name`, `price`,`image` FROM `products`'

;
   return { products, q };
}


