module.exports = {
  // Use the require(...) array form to avoid "using tailwindcss directly as a PostCSS plugin" errors
  plugins: [
    // Use the official Tailwind PostCSS plugin package per the build error
    require('@tailwindcss/postcss'),
    require('autoprefixer'),
  ],
}