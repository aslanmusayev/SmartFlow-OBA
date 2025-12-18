/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#f5b026',
                'primary-glow': 'rgba(245, 176, 38, 0.4)',
                secondary: '#27ae60',
                'bg-dark': '#0f1115',
                'bg-card': '#181b21',
            }
        },
    },
    plugins: [],
}
