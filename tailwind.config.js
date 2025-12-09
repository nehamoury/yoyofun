/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                disney: {
                    blue: '#002244',
                    lightBlue: '#0077c8',
                    darkBlue: '#001a33',
                    gold: '#c5a059',
                    offWhite: '#f5f5f5',
                }
            },
            fontFamily: {
                sans: ['"Avenir Next"', 'Helvetica', 'Arial', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
