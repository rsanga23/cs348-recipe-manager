# CS348 Recipe Manager

## Cloud Deployment URL

Live application:

https://cs348-recipe-manager-83323786042.us-central1.run.app/

GitHub repository:

https://github.com/rsanga23/cs348-recipe-manager

## Application Overview

CS348 Recipe Manager is a full-stack web application for storing recipes and generating database-backed recipe reports.

The app supports:

- Viewing all recipes in a table
- Adding new recipes
- Editing existing recipes
- Deleting recipes
- Filtering recipes in a report by cuisine, difficulty, ingredient, prep time, and cook time
- Displaying report statistics such as total recipes, average prep time, average cook time, average servings, and cuisine breakdown

The database stores cuisines, ingredients, recipes, and recipe-ingredient relationships. Recipe form dropdowns for cuisines and ingredients are populated dynamically from the database through backend API routes.

The project also includes Stage 3 database concepts:

- Parameterized SQL queries for SQL injection protection
- Indexes supporting report filters
- Transactions for multi-step recipe create and update operations
- PostgreSQL's default `READ COMMITTED` isolation level

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: FastAPI, Python 3.11, psycopg 3
- **Database**: PostgreSQL 16
- **Cloud deployment**: Google Cloud Run
- **Cloud database**: Google Cloud SQL for PostgreSQL
- **Containerization**: Docker

## AI Usage

AI tools were used to assist with planning Stage 3 work, reviewing the project requirements, identifying missing rubric items, drafting deployment steps, and generating implementation suggestions for indexes, Cloud Run packaging, and documentation.

All AI-assisted output was reviewed against the project code and instructions. The final code and documentation were tested and checked for consistency with the FastAPI, React, PostgreSQL, Docker, and Google Cloud deployment approach used in this project.
