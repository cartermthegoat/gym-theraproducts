

 import { db } from '#lib/server/db.js'
export async function load({ url }) {
    const q = url.searchParams.get('q');
    const category = url.searchParams.get('category');
    const sort = url.searchParams.get('sort');
 let sql = 'SELECT * FROM `products` WHERE 1 = 1'; 
 const values = [];
 if (q) {
    sql += ' AND `name` LIKE ?';
    values.push('%' + q + '%');
 }
if (category) {
    sql += ' AND `category_id` = ?';
    values.push(category);
}
    const [products] = await db.query(sql, values)
    const [categories] = await db.query('SELECT * FROM `categories`');
    'SELECT `id`,`name`, `price`,`image` FROM `products`'

;
   return { products, categories, q, category, sort };
}


