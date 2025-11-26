// Recipe API Integration
// Using Spoonacular API (free tier available)

class RecipeAPI {
    static API_KEY = 'demo'; // Replace with actual API key from spoonacular.com
    static BASE_URL = 'https://api.spoonacular.com/recipes';

    static async searchByIngredients(ingredients) {
        // For demo purposes, return mock data if API key is 'demo'
        if (this.API_KEY === 'demo') {
            return this.getMockRecipes(ingredients);
        }

        try {
            const response = await fetch(
                `${this.BASE_URL}/findByIngredients?ingredients=${ingredients}&number=6&apiKey=${this.API_KEY}`
            );
            
            if (!response.ok) throw new Error('API request failed');
            return await response.json();
        } catch (error) {
            console.error('Recipe API error:', error);
            return this.getMockRecipes(ingredients);
        }
    }

    static getMockRecipes(ingredients) {
        const ingredientList = ingredients.toLowerCase().split(',');
        const recipes = [
            {
                id: 1,
                title: 'Quick Veggie Stir Fry',
                usedIngredientCount: 2,
                missedIngredientCount: 1
            },
            {
                id: 2,
                title: 'Fresh Garden Salad',
                usedIngredientCount: 3,
                missedIngredientCount: 0
            },
            {
                id: 3,
                title: 'Creamy Pasta Delight',
                usedIngredientCount: 2,
                missedIngredientCount: 2
            },
            {
                id: 4,
                title: 'Hearty Soup Bowl',
                usedIngredientCount: 2,
                missedIngredientCount: 1
            },
            {
                id: 5,
                title: 'Breakfast Scramble',
                usedIngredientCount: 1,
                missedIngredientCount: 2
            },
            {
                id: 6,
                title: 'Smoothie Bowl',
                usedIngredientCount: 2,
                missedIngredientCount: 1
            }
        ];

        return recipes;
    }
}
