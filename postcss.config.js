module.exports = {
  plugins: [
    require('@fullhuman/postcss-purgecss')({
      content: [
        './src/**/*.html',
        './src/**/*.js',
        './index.html'
      ],
      safelist: ['show', 'collapse', 'active'], // Clases de Bootstrap que quieras conservar
    }),
    require('autoprefixer'),
    require('cssnano')({ preset: 'default' })
  ]
}
