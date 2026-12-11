-- What products cost less than $20?
SELECT `name`, `price` FROM `products` WHERE `price` < 20;
-- What's in one category? Use the id you wrote down
SELECT `name`, `price` FROM `products` WHERE `category-id` = 2
-- What are all the products, A to Z?
SELECT `name`, `price` FROM `products` ORDER BY `name`
-- What are your three cheapest products?
SELECT `name`, `price` FROM `products` ORDER BY `price`
-- What is the most expensive products in one category 
SELECT `name`, `price` FROM `products` WHERE `category_id` = 3 ORDER BY `price` DESC LIMIT 1;