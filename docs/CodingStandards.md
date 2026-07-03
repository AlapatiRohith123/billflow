# Coding Standards

## TypeScript

- Keep `strict` mode enabled.
- Prefer explicit public interfaces at module boundaries.
- Use Zod for runtime validation at external boundaries.
- Use type-only imports when importing types.

## Backend

- Keep controllers thin and services focused.
- Keep persistence access in repositories.
- Return API responses through the response formatter.
- Attach request identifiers to every response and log line.
- Validate environment variables during boot.

## Frontend

- Keep route components focused on composition.
- Put reusable primitives in `components`.
- Put domain-specific UI and hooks under `features`.
- Use TanStack Query for server state and Zustand for local client state.
- Keep forms typed with React Hook Form and Zod when form workflows are added.
