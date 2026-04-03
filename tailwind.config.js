module.exports = {
    content: ["./**/*.{html,js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                space: ['"Space Grotesk"', 'sans-serif'],
            },
            maxWidth: {
                'container': '1440px',
            },
            colors: {
                primary: '#191A23',
                loginprimary: '#181818',
            },
        },
    },
}