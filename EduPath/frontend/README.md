# EduPath frontend

The React application starts in `src/main.jsx`. Only the login and registration screens load before the server confirms the session. `src/App.jsx` defines the authenticated routes. The studio directory contains the course library, readings, quizzes, assessments, settings and notebook.

Run the development and production commands from the repository root. See the [deployment and persistence guide](../../README.md) for Vercel, Node, and Cloudflare settings.

## Home illustration

The [study-desk artwork](src/studio/study-desk.webp) was generated with the built-in ImageGen tool. Its production prompt was:

> Create a polished premium 3D editorial still life for the right half of a developer education website hero, landscape 3:2. A tactile mint pale sage retro desktop computer with CRT and deep forest green glass screen showing a single luminous lime </> symbol, a slanted chunky mechanical keyboard in front with sage and cream keys, a small stack of cream learning books and one vivid tangerine orange book, orange pencil, and a single small translucent mint cube. Isometric three-quarter studio product photography meets sophisticated clay render. Restrained composition, strong silhouette, tactile plastics, small details, soft studio reflections and cast shadows. All objects sit on a near-black deep forest green surface against same dim dark evergreen background, with a very subtle dark green drafting grid on the floor fading to near-black corners. Main computer is the focus, centered, screen faces viewer, books to its left. Fill the picture, no border, no people, no lettering except code symbol, no watermarks, no headings. Sophisticated not childish, suitable as a wide hero image.
