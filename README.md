# 🥗 Smart Pantry Buddy

**Never waste food again!** Track your groceries, get expiry reminders, and discover recipes to use ingredients before they spoil.

## Features

- **Quick Item Logging**: Add grocery items with expiry dates in seconds
- **Smart Expiry Alerts**: Visual warnings for items expiring soon
- **Recipe Suggestions**: Get recipe ideas based on ingredients nearing expiry
- **Category Organization**: Organize items by dairy, produce, meat, grains, etc.
- **Mobile-Friendly**: Clean, responsive design works on any device
- **Local Storage**: Your data stays private on your device

## Getting Started

1. Open `index.html` in your browser
2. Add grocery items with their expiry dates
3. Check the "Expiring Soon" section for alerts
4. Click "Get Recipe Ideas" to find recipes using your ingredients

## Recipe API Setup (Optional)

The app works with mock data out of the box. For real recipe suggestions:

1. Get a free API key from [Spoonacular](https://spoonacular.com/food-api)
2. Replace `'demo'` in `api.js` with your API key:
   ```javascript
   static API_KEY = 'your_api_key_here';
   ```

## Tech Stack

- Pure HTML/CSS/JavaScript (no frameworks needed)
- LocalStorage for data persistence
- Spoonacular API for recipe suggestions
- Responsive CSS Grid layout

## Why This Matters

- **40% of food** in the US is wasted
- Average household wastes **$1,500/year** on spoiled food
- Simple tracking can reduce waste by **30%**

## Future Enhancements

- Email/SMS notifications for expiry alerts
- Barcode scanning for quick item entry
- Shopping list generation
- Nutrition tracking
- Multi-user household support

## License

MIT - Build something amazing!
