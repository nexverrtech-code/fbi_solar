Fonts (Inter and Manrope, variable) are self-hosted from the @fontsource-variable
npm packages. Vite copies the .woff2 files into dist/assets at build time, so no
request is made to Google Fonts. Nothing needs to be placed in this folder.
