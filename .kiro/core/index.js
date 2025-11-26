/**
 * Core entry for Kiro integration with Smart Grocery Pantry.
 * Bootstraps project context and exposes commands for agents.
 */
export function loadProjectContext() {
  return {
    name: 'Smart Grocery Pantry',
    files: [
      'index.html',
      'app.js',
      'api.js',
      'styles.css'
    ]
  };
}

export function commands() {
  return {
    listItems: {
      description: 'List pantry items',
      run: async () => {
        // TODO: integrate with app.js/api.js
      }
    },
    addItem: {
      description: 'Add a pantry item',
      run: async (item) => {
        // TODO: integrate with api.js
      }
    }
  };
}