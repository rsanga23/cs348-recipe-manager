INSERT INTO cuisines (name) VALUES
    ('Italian'),
    ('Mexican'),
    ('Indian'),
    ('Chinese'),
    ('Japanese'),
    ('Thai'),
    ('French'),
    ('American'),
    ('Mediterranean'),
    ('Korean');

INSERT INTO ingredients (name, category) VALUES
    ('Chicken Breast', 'Protein'),
    ('Ground Beef', 'Protein'),
    ('Salmon', 'Protein'),
    ('Tofu', 'Protein'),
    ('Shrimp', 'Protein'),
    ('Eggs', 'Protein'),
    ('Garlic', 'Vegetable'),
    ('Onion', 'Vegetable'),
    ('Tomato', 'Vegetable'),
    ('Bell Pepper', 'Vegetable'),
    ('Spinach', 'Vegetable'),
    ('Broccoli', 'Vegetable'),
    ('Carrot', 'Vegetable'),
    ('Mushroom', 'Vegetable'),
    ('Rice', 'Grain'),
    ('Pasta', 'Grain'),
    ('Bread', 'Grain'),
    ('Flour', 'Grain'),
    ('Olive Oil', 'Oil & Fat'),
    ('Butter', 'Oil & Fat'),
    ('Soy Sauce', 'Condiment'),
    ('Lemon', 'Fruit'),
    ('Lime', 'Fruit'),
    ('Cheese', 'Dairy'),
    ('Heavy Cream', 'Dairy'),
    ('Milk', 'Dairy'),
    ('Salt', 'Seasoning'),
    ('Black Pepper', 'Seasoning'),
    ('Cumin', 'Seasoning'),
    ('Basil', 'Herb');

-- Recipe 1: Chicken Alfredo (Italian)
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, cuisine_id)
VALUES ('Chicken Alfredo', 'Creamy pasta with grilled chicken and parmesan', 15, 25, 4, 'Medium',
    (SELECT id FROM cuisines WHERE name = 'Italian'));

INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
    ((SELECT id FROM recipes WHERE title = 'Chicken Alfredo'), (SELECT id FROM ingredients WHERE name = 'Chicken Breast'), 2, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Alfredo'), (SELECT id FROM ingredients WHERE name = 'Pasta'), 400, 'grams'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Alfredo'), (SELECT id FROM ingredients WHERE name = 'Heavy Cream'), 1, 'cup'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Alfredo'), (SELECT id FROM ingredients WHERE name = 'Garlic'), 3, 'cloves'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Alfredo'), (SELECT id FROM ingredients WHERE name = 'Butter'), 2, 'tbsp');

-- Recipe 2: Beef Tacos (Mexican)
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, cuisine_id)
VALUES ('Beef Tacos', 'Classic ground beef tacos with fresh toppings', 10, 15, 6, 'Easy',
    (SELECT id FROM cuisines WHERE name = 'Mexican'));

INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
    ((SELECT id FROM recipes WHERE title = 'Beef Tacos'), (SELECT id FROM ingredients WHERE name = 'Ground Beef'), 500, 'grams'),
    ((SELECT id FROM recipes WHERE title = 'Beef Tacos'), (SELECT id FROM ingredients WHERE name = 'Onion'), 1, 'piece'),
    ((SELECT id FROM recipes WHERE title = 'Beef Tacos'), (SELECT id FROM ingredients WHERE name = 'Tomato'), 2, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Beef Tacos'), (SELECT id FROM ingredients WHERE name = 'Cumin'), 1, 'tsp'),
    ((SELECT id FROM recipes WHERE title = 'Beef Tacos'), (SELECT id FROM ingredients WHERE name = 'Lime'), 1, 'piece');

-- Recipe 3: Chicken Tikka Masala (Indian)
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, cuisine_id)
VALUES ('Chicken Tikka Masala', 'Tender chicken in a rich spiced tomato-cream sauce', 20, 35, 4, 'Hard',
    (SELECT id FROM cuisines WHERE name = 'Indian'));

INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
    ((SELECT id FROM recipes WHERE title = 'Chicken Tikka Masala'), (SELECT id FROM ingredients WHERE name = 'Chicken Breast'), 3, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Tikka Masala'), (SELECT id FROM ingredients WHERE name = 'Tomato'), 4, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Tikka Masala'), (SELECT id FROM ingredients WHERE name = 'Heavy Cream'), 0.5, 'cup'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Tikka Masala'), (SELECT id FROM ingredients WHERE name = 'Garlic'), 4, 'cloves'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Tikka Masala'), (SELECT id FROM ingredients WHERE name = 'Onion'), 2, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Chicken Tikka Masala'), (SELECT id FROM ingredients WHERE name = 'Cumin'), 2, 'tsp');

-- Recipe 4: Fried Rice (Chinese)
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, cuisine_id)
VALUES ('Fried Rice', 'Quick vegetable fried rice with eggs and soy sauce', 10, 10, 3, 'Easy',
    (SELECT id FROM cuisines WHERE name = 'Chinese'));

INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
    ((SELECT id FROM recipes WHERE title = 'Fried Rice'), (SELECT id FROM ingredients WHERE name = 'Rice'), 3, 'cups'),
    ((SELECT id FROM recipes WHERE title = 'Fried Rice'), (SELECT id FROM ingredients WHERE name = 'Eggs'), 3, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Fried Rice'), (SELECT id FROM ingredients WHERE name = 'Soy Sauce'), 3, 'tbsp'),
    ((SELECT id FROM recipes WHERE title = 'Fried Rice'), (SELECT id FROM ingredients WHERE name = 'Carrot'), 1, 'piece'),
    ((SELECT id FROM recipes WHERE title = 'Fried Rice'), (SELECT id FROM ingredients WHERE name = 'Bell Pepper'), 1, 'piece');

-- Recipe 5: Salmon Teriyaki (Japanese)
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, cuisine_id)
VALUES ('Salmon Teriyaki', 'Glazed salmon fillets with teriyaki sauce over rice', 10, 20, 2, 'Medium',
    (SELECT id FROM cuisines WHERE name = 'Japanese'));

INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
    ((SELECT id FROM recipes WHERE title = 'Salmon Teriyaki'), (SELECT id FROM ingredients WHERE name = 'Salmon'), 2, 'fillets'),
    ((SELECT id FROM recipes WHERE title = 'Salmon Teriyaki'), (SELECT id FROM ingredients WHERE name = 'Soy Sauce'), 3, 'tbsp'),
    ((SELECT id FROM recipes WHERE title = 'Salmon Teriyaki'), (SELECT id FROM ingredients WHERE name = 'Rice'), 2, 'cups'),
    ((SELECT id FROM recipes WHERE title = 'Salmon Teriyaki'), (SELECT id FROM ingredients WHERE name = 'Garlic'), 2, 'cloves'),
    ((SELECT id FROM recipes WHERE title = 'Salmon Teriyaki'), (SELECT id FROM ingredients WHERE name = 'Lemon'), 1, 'piece');

-- Recipe 6: Pad Thai (Thai)
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, cuisine_id)
VALUES ('Pad Thai', 'Stir-fried rice noodles with shrimp, peanuts, and lime', 15, 15, 2, 'Medium',
    (SELECT id FROM cuisines WHERE name = 'Thai'));

INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
    ((SELECT id FROM recipes WHERE title = 'Pad Thai'), (SELECT id FROM ingredients WHERE name = 'Shrimp'), 300, 'grams'),
    ((SELECT id FROM recipes WHERE title = 'Pad Thai'), (SELECT id FROM ingredients WHERE name = 'Eggs'), 2, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Pad Thai'), (SELECT id FROM ingredients WHERE name = 'Lime'), 2, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Pad Thai'), (SELECT id FROM ingredients WHERE name = 'Soy Sauce'), 2, 'tbsp'),
    ((SELECT id FROM recipes WHERE title = 'Pad Thai'), (SELECT id FROM ingredients WHERE name = 'Garlic'), 3, 'cloves');

-- Recipe 7: Classic Burger (American)
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, cuisine_id)
VALUES ('Classic Burger', 'Juicy beef burger with lettuce, tomato, and cheese', 10, 12, 4, 'Easy',
    (SELECT id FROM cuisines WHERE name = 'American'));

INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
    ((SELECT id FROM recipes WHERE title = 'Classic Burger'), (SELECT id FROM ingredients WHERE name = 'Ground Beef'), 600, 'grams'),
    ((SELECT id FROM recipes WHERE title = 'Classic Burger'), (SELECT id FROM ingredients WHERE name = 'Cheese'), 4, 'slices'),
    ((SELECT id FROM recipes WHERE title = 'Classic Burger'), (SELECT id FROM ingredients WHERE name = 'Tomato'), 1, 'piece'),
    ((SELECT id FROM recipes WHERE title = 'Classic Burger'), (SELECT id FROM ingredients WHERE name = 'Onion'), 1, 'piece'),
    ((SELECT id FROM recipes WHERE title = 'Classic Burger'), (SELECT id FROM ingredients WHERE name = 'Bread'), 4, 'buns');

-- Recipe 8: Spinach Mushroom Quiche (French)
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, cuisine_id)
VALUES ('Spinach Mushroom Quiche', 'Savory egg custard tart with spinach and mushrooms', 20, 40, 6, 'Hard',
    (SELECT id FROM cuisines WHERE name = 'French'));

INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
    ((SELECT id FROM recipes WHERE title = 'Spinach Mushroom Quiche'), (SELECT id FROM ingredients WHERE name = 'Eggs'), 5, 'pieces'),
    ((SELECT id FROM recipes WHERE title = 'Spinach Mushroom Quiche'), (SELECT id FROM ingredients WHERE name = 'Spinach'), 200, 'grams'),
    ((SELECT id FROM recipes WHERE title = 'Spinach Mushroom Quiche'), (SELECT id FROM ingredients WHERE name = 'Mushroom'), 150, 'grams'),
    ((SELECT id FROM recipes WHERE title = 'Spinach Mushroom Quiche'), (SELECT id FROM ingredients WHERE name = 'Heavy Cream'), 1, 'cup'),
    ((SELECT id FROM recipes WHERE title = 'Spinach Mushroom Quiche'), (SELECT id FROM ingredients WHERE name = 'Cheese'), 100, 'grams'),
    ((SELECT id FROM recipes WHERE title = 'Spinach Mushroom Quiche'), (SELECT id FROM ingredients WHERE name = 'Flour'), 200, 'grams'),
    ((SELECT id FROM recipes WHERE title = 'Spinach Mushroom Quiche'), (SELECT id FROM ingredients WHERE name = 'Butter'), 100, 'grams');
