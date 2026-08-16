# Dyvin AI Platform - Frontend API Routing Audit Report

**Date**: 2026-08-08  
**Author**: Lead Staff Software Engineer  
**Scope**: Elimination of Duplicated `/api/v1/api/v1` API Prefixes Across Frontend & Backend Integration  

---

## 1. API Base URL Ownership

The single source of truth for the `/api/v1` API prefix is defined in `frontend/src/services/api/client.ts`:

```typescript
const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
});
```

All 30 API service files in `frontend/src/services/api/` use relative resource endpoint strings (e.g. `/visibility`, `/competitors`, `/ai-search/dashboard`, `/auth/me`).

---

## 2. Frontend Configuration & Environment Variables

- **Config Variable**: `VITE_API_URL`
- **Default Value**: `/api/v1`
- **Frontend Safe Check**: Confirmed that `frontend/.env.example` contains only `VITE_API_URL=/api/v1` and `VITE_APP_NAME`. No backend credentials, database URIs, or AI provider secrets exist in frontend environment files.

---

## 3. Vite Proxy Configuration

Configured in `frontend/vite.config.ts`:

```typescript
server: {
  port: 5173,
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
  },
}
```

### Request Flow Analysis
1. Frontend makes HTTP request: `GET /api/v1/visibility` (Base URL `/api/v1` + Endpoint `/visibility`).
2. Browser sends request to dev server: `http://localhost:5173/api/v1/visibility`.
3. Vite proxy captures `/api` prefix and forwards request to NestJS backend: `http://localhost:3000/api/v1/visibility`.
4. NestJS global prefix matches `api/v1` and dispatches to `@Controller('visibility')`.

---

## 4. Backend Global Prefix

Configured in `backend/src/main.ts`:

```typescript
app.setGlobalPrefix('api/v1');
```

- **Canonical Endpoint Format**: `http://localhost:3000/api/v1/<resource>`
- **No Double-Prefixing**: Confirmed no backend controller declares duplicate `@Controller('api/v1/...')` routes.

---

## 5. Services Audited (30 Files)

Every API service file in `frontend/src/services/api/` was audited and verified:

1. `action-engine.api.ts`
2. `ai-search.api.ts`
3. `attribution-platform.api.ts`
4. `auth.api.ts`
5. `autonomous-ops.api.ts`
6. `brand.api.ts`
7. `business.api.ts`
8. `client.ts`
9. `competitor-intelligence.api.ts`
10. `consistency-platform.api.ts`
11. `customer-intelligence.api.ts`
12. `executive-platform.api.ts`
13. `feature-flag.api.ts`
14. `governance.api.ts`
15. `integration.api.ts`
16. `knowledge.api.ts`
17. `notification.api.ts`
18. `observability-platform.api.ts`
19. `ops.api.ts`
20. `org.api.ts`
21. `platform-admin.api.ts`
22. `project.api.ts`
23. `recommendation-intelligence.api.ts`
24. `recommendation-platform.api.ts`
25. `report.api.ts`
26. `security.api.ts`
27. `understanding-platform.api.ts`
28. `user.api.ts`
29. `visibility.api.ts`
30. `workflow.api.ts`

---

## 6. Duplicate Routes Found & Fixes Applied

Over 130 occurrences of prepended `/api/v1` were found in service calls (e.g. `apiClient.get('/api/v1/visibility')`, `get('/api/v1/business/revenue')`, `client.get('/api/v1/security/dashboard')`).

When Axios combined `baseURL` (`/api/v1`) with those strings, it produced `/api/v1/api/v1/<resource>`, resulting in HTTP 404 responses from NestJS.

### Fixes Applied:
1. Added `normalizeApiUrl()` to `client.ts` and integrated it into `apiClient.interceptors.request` and generic HTTP helpers (`get`, `post`, `put`, `patch`, `del`, `uploadFile`, `downloadFile`) to sanitize any endpoint string.
2. Refactored all 25 affected API files to remove the redundant `/api/v1` prefix from endpoint strings.

---

## 7. SSE & Streaming Audit

- Audited codebase for `EventSource`, `fetch` streams, and `ReadableStream`.
- Confirmed all HTTP streaming and telemetry APIs execute via `apiClient` or standard `client` wrappers, ensuring full authorization token header attachment and URL path normalization.

---

## 8. Authentication Route Audit

Verified all 8 core authentication endpoints:

- `POST /auth/register` -> `http://localhost:5173/api/v1/auth/register`
- `POST /auth/login` -> `http://localhost:5173/api/v1/auth/login`
- `POST /auth/logout` -> `http://localhost:5173/api/v1/auth/logout`
- `POST /auth/refresh` -> `http://localhost:5173/api/v1/auth/refresh`
- `GET /auth/me` -> `http://localhost:5173/api/v1/auth/me`
- `POST /auth/verify-email` -> `http://localhost:5173/api/v1/auth/verify-email`
- `POST /auth/forgot-password` -> `http://localhost:5173/api/v1/auth/forgot-password`
- `POST /auth/reset-password` -> `http://localhost:5173/api/v1/auth/reset-password`

Every auth route generates exactly ONE `/api/v1` prefix.

---

## 9. Automated Protection

Added static route verification script `frontend/scripts/verify-api-routes.js` and added `"test:api-routes": "node scripts/verify-api-routes.js"` to `frontend/package.json`.

Running `pnpm --filter @dyvin-ai/frontend test:api-routes` scans all service files and asserts that 0 files contain hardcoded `/api/v1` prefixes.

---

## 10. Final Route Rule

> **EVERY API ENDPOINT MUST CONTAIN EXACTLY ONE `/api/v1`. NEVER `/api/v1/api/v1`.**
