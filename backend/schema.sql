DROP TABLE IF EXISTS recipe_ingredients CASCADE;
DROP TABLE IF EXISTS recipes CASCADE;
DROP TABLE IF EXISTS ingredients CASCADE;
DROP TABLE IF EXISTS cuisines CASCADE;

CREATE TABLE cuisines (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE ingredients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL
);

CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    prep_time INT NOT NULL CHECK (prep_time >= 0),
    cook_time INT NOT NULL CHECK (cook_time >= 0),
    servings INT NOT NULL CHECK (servings > 0),
    difficulty VARCHAR(10) NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
    date_added DATE NOT NULL DEFAULT CURRENT_DATE,
    cuisine_id INT NOT NULL REFERENCES cuisines(id)
);

CREATE TABLE recipe_ingredients (
    id SERIAL PRIMARY KEY,
    recipe_id INT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    ingredient_id INT NOT NULL REFERENCES ingredients(id),
    quantity DECIMAL(10, 2) NOT NULL CHECK (quantity > 0),
    unit VARCHAR(30) NOT NULL,
    UNIQUE (recipe_id, ingredient_id)
);

-- Stage 3 indexes supporting the report filters and frequent lookups.
-- Primary keys and UNIQUE constraints already create indexes for ids and names.
CREATE INDEX idx_recipes_cuisine_id ON recipes(cuisine_id);
CREATE INDEX idx_recipes_difficulty ON recipes(difficulty);
CREATE INDEX idx_recipes_prep_time ON recipes(prep_time);
CREATE INDEX idx_recipes_cook_time ON recipes(cook_time);
CREATE INDEX idx_recipes_cuisine_difficulty ON recipes(cuisine_id, difficulty);
CREATE INDEX idx_recipe_ingredients_ingredient_id ON recipe_ingredients(ingredient_id);
