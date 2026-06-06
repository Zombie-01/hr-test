# Front-end

## Environment configuration

This project uses Vite environment variables for runtime API configuration.

Copy the example file and adjust the value before running locally:

```bash
copy .env.example .env
```

### Available variables

- `VITE_API_BASE_URL` - base URL for backend API calls

Example:

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

## Scripts

- `npm run dev` - start development server
- `npm run build` - build production bundle
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint

## Notes

- `.env` is ignored by Git, so local credentials and API endpoints stay private.
- `src/services/api.ts` reads the API base URL from `import.meta.env.VITE_API_BASE_URL`.
- If the variable is missing, the app falls back to `http://localhost:3001/api`.
