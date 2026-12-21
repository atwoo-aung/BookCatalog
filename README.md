# Book Library

Open docs/index.html directly in a browser to try the built app.

## Development

Use Node.js 22.12+. From the project folder run:

    npm ci
    npm run dev

Run npm run build to update docs/index.html after editing the source.

## GitHub Pages

1. Create a GitHub repository named book-library.
2. Upload the contents of this folder. Keep src and docs at the repository root. Exclude node_modules.
3. Open Settings → Pages. Choose Deploy from a branch, select main and /docs, then save.
4. Open the published link from Pages and check the catalog. Submit the GitHub link and the original ZIP to AU LMS.

## Route checks

- #/ opens the welcome page.
- #/books shows all four books.
- #/books?genre=fiction and #/books?genre=science display the chosen genre above all four cards.
- Each View book link opens the matching ID, for example #/books/BK02.
