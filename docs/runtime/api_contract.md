# Dyvin AI Platform - API Contract Specification

**Date**: 2026-08-07  
**Status**: Active Production Standard  
**Backend Framework**: NestJS  
**Frontend Client**: Axios + Zustand  

---

## 1. Backend Response Envelope

All API endpoints served by NestJS return a uniform response envelope:

```typescript
interface ResponseEnvelope<T> {
  success: boolean;
  statusCode: number;
  data: T;
  timestamp: string;
}
```

### Standard Success Structure (HTTP 200 / 201)
```json
{
  "success": true,
  "statusCode": 200,
  "data": { ... },
  "timestamp": "2026-08-07T22:17:34.000Z"
}
```

### Standard Error Structure (HTTP 4xx / 5xx)
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Detailed error message",
  "errors": {
    "field": ["validation error message"]
  },
  "code": "ERROR_CODE",
  "timestamp": "2026-08-07T22:17:34.000Z"
}
```

---

## 2. Frontend Contract & Unwrapping Strategy

### Unwrapping Rule
**The response envelope is unwrapped centrally at the HTTP client boundary (`client.ts`).** No component, Zustand store, or individual API service file ever receives or manages the response envelope.

```
+-------------------+      +-----------------------+      +-------------------+
|  NestJS Controller| ---> | Envelope Interceptor  | ---> |   Frontend API    |
| (Returns Envelope)|      | (Extracts res.data.data)|    |   (Receives T)    |
+-------------------+      +-----------------------+      +-------------------+
                                                                    |
                                                                    v
                                                          +-------------------+
                                                          |  Zustand Store /  |
                                                          |    UI Components  |
                                                          +-------------------+
```

---

## 3. Service Data Contracts

### 3.1 Authentication (`auth.api.ts`)

| Endpoint | Method | Input DTO | Payload Returned (`T`) |
| :--- | :--- | :--- | :--- |
| `/auth/register` | `POST` | `RegisterRequest` | `AuthResponse` (`{ user, tokens }`) |
| `/auth/login` | `POST` | `LoginRequest` | `AuthResponse` (`{ user, tokens }`) |
| `/auth/logout` | `POST` | `{ refreshToken }` | `{ message: string }` |
| `/auth/refresh` | `POST` | `{ refreshToken }` | `AuthTokens` (`{ accessToken, refreshToken }`) |
| `/auth/forgot-password` | `POST` | `ForgotPasswordRequest` | `{ message: string }` |
| `/auth/reset-password` | `POST` | `ResetPasswordRequest` | `{ message: string }` |
| `/auth/verify-email` | `POST` | `VerifyEmailRequest` | `{ message: string }` |
| `/auth/me` | `GET` | None | `AuthUser` |

### 3.2 Organizations (`org.api.ts`)

| Endpoint | Method | Input DTO | Payload Returned (`T`) |
| :--- | :--- | :--- | :--- |
| `/organizations` | `POST` | `CreateOrganizationRequest` | `OrganizationDetails` |
| `/organizations` | `GET` | None | `Organization[]` |
| `/organizations/:id` | `GET` | None | `OrganizationDetails` |
| `/organizations/:id` | `PATCH` | `UpdateOrganizationRequest` | `Organization` |
| `/organizations/:id/invitations` | `POST` | `CreateInvitationRequest` | `Invitation` |
| `/organizations/invitations/accept` | `POST` | `AcceptInvitationRequest` | `{ message: string }` |

### 3.3 Projects (`project.api.ts`)

| Endpoint | Method | Headers / DTO | Payload Returned (`T`) |
| :--- | :--- | :--- | :--- |
| `/api/v1/projects` | `POST` | `X-Organization-Id` | `Project` |
| `/api/v1/projects` | `GET` | `X-Organization-Id` | `Project[]` |
| `/api/v1/projects/:id` | `GET` | `X-Organization-Id` | `Project` |
| `/api/v1/projects/:id` | `PATCH` | `X-Organization-Id` | `Project` |
| `/api/v1/projects/:id/websites` | `POST` | `X-Organization-Id` | `Website` |

### 3.4 Platform Admin & Observability (`platform-admin.api.ts`, `observability-platform.api.ts`)

| Endpoint | Method | Payload Returned (`T`) |
| :--- | :--- | :--- |
| `/billing/plans` | `GET` | `BillingPlan[]` |
| `/billing/subscription` | `GET` | `SubscriptionOverview` |
| `/api/v1/admin/tenants` | `GET` | `TenantItem[]` |
| `/api/v1/ops/health` | `GET` | `HealthData` |
| `/api/v1/ops/slo` | `GET` | `SloMetricItem[]` |

---

## 4. Summary of Changes

- **Modified Files**:
  - [`frontend/src/services/api/client.ts`](file:///d:/dyvin%20Ai/frontend/src/services/api/client.ts)
  - [`frontend/src/services/api/auth.api.ts`](file:///d:/dyvin%20Ai/frontend/src/services/api/auth.api.ts)
- **Root Cause**: Mismatch between raw backend envelope format and expected store payloads.
- **Fix Implemented**: Centralized envelope unwrapping in Axios response interceptor.
- **Remaining Issues**: None.
