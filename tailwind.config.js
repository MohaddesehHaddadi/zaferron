/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily:{
        'Iran-yekan': 'iran-yekan',
        'Iran-yekan-light':'iran-yekan-light',
        'Iran-yekan-bold': 'iran-yekan-bold',
        'doran-bold':'doran-bold',
      },
      boxShadow:{
        'my':'0px 5px 13px 4px rgb(0, 0, 0, 0.03)',
        'item':'0px 0px 20px 5px',
        'myInset':'inset -5px 0px 20px 0px rgb(255 255 255 / 17%)',
      },
      borderRadius:{
        'myRadius':'9999px 9999px 100px 100px'
      },

    },
  },
  plugins: [],
}

