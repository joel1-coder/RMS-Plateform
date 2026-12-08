# RMS Autonomous QA Report

Run date: 2026-10-23

## Scope and source of truth

The supplied autonomous QA specifications were reconciled against the repository. The exact `RMS_TEST_SPEC.md` named by the specification is not present, so the supplied system directory guide and the implementation were used as the source of truth. No environment values, passwords, tokens, or personal records are included in this report.

The frontend declares 63 application routes: 3 public/auth routes, 12 admin routes, 11 scholar routes, 22 supervisor routes, 7 HOD routes, and 8 DRC routes. The remaining route declarations are layout/index/catch-all declarations and are not additional pages.

## Result summary

| Result | Before | After this run |
| --- | ---: | ---: |
| PASS | 0 | 3 |
| FAIL | 0 | 0 |
| BLOCKED | 0 | 3 |
| SKIPPED | 0 | 0 |
| NOT VERIFIED | 63 | 63 |

The counts are evidence counts, not a claim that all 63 pages are defect-free. The three PASS results are the frontend production build, frontend lint completion, and backend syntax lint completion.

## Environment discovered

- Frontend: React, Vite, React Router, `http://localhost:5173` in the project configuration.
- Backend: Node.js, Express, Mongoose, REST API under `/api/*`, expected port 5000.
- Database: MongoDB, with a Jest `mongodb-memory-server` fallback.
- Existing backend test command: `npm.cmd test -- --runInBand` from `backend`.
- Existing frontend checks: `npm.cmd run lint` and `npm.cmd run build` from `frontend`.
- Authentication: Bearer JWT on backend; role authorization middleware; frontend session state in `sessionStorage`.
- Upload storage: local filesystem under the configured upload root.

## MongoDB connection update

The backend `MONGO_URI` setting was updated with the connection string supplied by the user and remains in the ignored `backend/.env` file. No connection string value is recorded in this report. A non-destructive `/health` check could not be completed because this environment rejected the local loopback socket before the backend became reachable; no seed, reset, or database mutation was performed.

## Verified checks

| Area | Status | Evidence |
| --- | --- | --- |
| Frontend build | PASS | `npm.cmd run build`; Vite transformed 2,449 modules and produced `dist`. |
| Frontend lint | PASS with warnings | `npm.cmd run lint` completed. Existing unused-variable and hook-dependency warnings remain. |
| Backend syntax lint | PASS | `node -c src/app.js && node -c src/server.js`, plus syntax checks for changed controllers/model/tests. |
| Route inventory | PASS | Source audit found the expected 63 page routes. |
| Shared institution branding | PASS | `/login` was visually checked; the supplied crest renders in both login brand placements and the shared portal branding component. |
| Legacy UI scan | PASS | Targeted old palette, default Vite branding, and decorative Unicode scans returned no matches in the checked source/public paths. |

## Defects fixed

| ID | Severity | Root cause | Fix | Regression coverage |
| --- | --- | --- | --- | --- |
| QA-001 | P1 | `User` stored plaintext passwords in `plainPassword`; admin API responses and the admin table exposed them. | Removed plaintext capture and API selection; admin UI now shows `Managed securely` and requires a new password only when changing one. | Added API assertion that admin user listings contain neither `password` nor `plainPassword`. Execution is blocked by the MongoDB environment below. |
| QA-002 | P2 | Publication uploads were stored in the `publication` subdirectory but returned as `/uploads/<filename>`, producing broken download paths. | Publication creation now uses the shared `publicFileUrl(file, 'publication')` helper. | Added synthetic PDF upload assertion for the returned `/uploads/publication/` path. Execution is blocked by the MongoDB environment below. |

## Blocked or unresolved items

| ID | Severity | Status | Evidence / reproduction |
| --- | --- | --- | --- |
| QA-003 | P1 | NOT VERIFIED / needs follow-up | `backend/src/app.js` serves the entire upload root through unauthenticated `express.static`. The specification requires role-aware file access. A complete fix needs a protected download endpoint plus frontend download handling for every upload type, followed by cross-role tests. |
| QA-004 | P1 | BLOCKED | API tests could not start the disposable MongoDB instance: `mongodb-memory-server` exited with a `mongod internal error (fassert() failure)`. No API test assertions ran. A reachable isolated MongoDB test service or compatible local binary is required. |
| QA-005 | P2 | NOT VERIFIED | Full Playwright coverage, all role boundaries, CRUD persistence, file upload/download authorization, and the cross-role Ph.D. lifecycle were not completed because the backend test database was unavailable and the in-app browser could not reach the loopback dev server during this run. |
| QA-006 | P2 | NOT VERIFIED | Frontend lint completed with existing warnings, including unused variables/catches, missing hook dependencies, and duplicate JSX `style` props. These should be cleaned incrementally with focused regression checks. |
| QA-007 | P2 | BLOCKED | The requested `ai-qa-fixes` branch could not be created because the workspace denied writes to `.git/refs`. Work was preserved on the current branch; no destructive Git operation was attempted. |
| QA-008 | P3 | NOT VERIFIED | Vite reports the main JavaScript chunk at approximately 1.29 MB after minification. Code splitting is recommended before production performance sign-off. |
| QA-009 | P1 | BLOCKED / mitigated in code | The supplied Atlas SRV hostname did not resolve from this environment, so the backend could not reach its `/health` listener. Removed the hard-coded public DNS override from `backend/src/config/db.js`; the backend now uses the machine's configured DNS resolver. Atlas Network Access and hostname validity still need confirmation from the user's normal network. |

## API, database, auth, and file results

- API contract execution: BLOCKED before test setup by the MongoDB memory-server failure.
- Database persistence and restart checks: NOT VERIFIED.
- Server-side role authorization: statically present on the registered API routes; runtime boundary behavior is NOT VERIFIED.
- JWT invalid/expired/malformed token behavior: statically handled by authentication middleware; runtime behavior is NOT VERIFIED.
- Upload extension and size validation: statically present in Multer configuration; runtime behavior is NOT VERIFIED.
- Public upload exposure: unresolved as QA-003 and must be fixed before security sign-off.
- No real academic database was intentionally modified. The attempted API suite was configured to use an in-memory test database only.

## Reproduction commands

From `frontend`:

```text
npm.cmd run lint
npm.cmd run build
```

From `backend`:

```text
npm.cmd run lint
$env:MONGO_URI_TEST=''; npm.cmd test -- --runInBand --no-cache --cacheDirectory .jest-cache
```

The last command is the intended one-command API verification, but is currently BLOCKED by the bundled MongoDB process assertion failure.

## Recommended next steps

1. Provide an isolated MongoDB test service or compatible `mongod` binary and rerun the API suite.
2. Replace public upload serving with authenticated, record-aware download endpoints and update all document links to use them.
3. Execute the full Playwright route, role, lifecycle, responsive, accessibility, and file suites.
4. Clean the remaining lint warnings and split the main frontend bundle before production performance sign-off.
