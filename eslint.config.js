import js from '@eslint/js';
import globals from 'globals';

// ESLint checks the code for common mistakes. Run it with: npm run lint
export default [
    js.configs.recommended,
    {
        // Server code (Node.js)
        files: ['**/*.js'],
        languageOptions: {
            sourceType: 'module',
            globals: globals.node,
        },
    },
    {
        // Frontend code (runs in the browser)
        files: ['public/**/*.js'],
        languageOptions: {
            sourceType: 'script',
            globals: globals.browser,
        },
    },
];
