# Next step: authenticated home experience

`AuthProvider` wraps both `HomeRoute` and its child routes, so calling
`setUser(currentUser)` after login updates the same context read by
`HomeRoute`. The state update causes consumers such as `HomeRoute` to render
again.

Build the next step around four distinct authentication states:

1. While authentication is being checked, show a loading state.
2. When `user` is present, show the main authenticated application.
3. When `user` is `null`, show the unauthenticated routes through the existing
   `Outlet`.
4. When the authentication check fails for a reason other than `401`, show a
   safe error message with a retry action.

First verify the context flow immediately after login. Then handle page
refreshes: React context exists only in memory, so refreshing the page resets
`user` even though the browser still has the `HttpOnly` cookie. When
`AuthProvider` first mounts, request `/api/auth/me` with credentials included:

- On `200`, store the returned user.
- On `401`, leave the user as `null`; this is an expected logged-out state.
- In either case, finish the initial loading state.
- Treat network or server failures separately from an ordinary `401` so an
  unavailable API is not silently presented as a logged-out session. Store a
  UI-safe error state rather than exposing the raw server error.

## Immediate task: retryable authentication error

Connect the sample `ErrorMessage` to the authentication state without putting
request logic inside the presentation component:

1. Decide how `AuthProvider` will represent an unexpected restoration failure
   separately from `user` and `loading`.
2. Make the restoration operation callable both on provider mount and when the
   user chooses Retry.
3. Let `HomeRoute` choose between loading, authenticated, logged-out, and error
   UI. Do not redirect for a temporary `/me` failure.
4. Pass a retry callback into the error component. For this use case, a Retry
   action is more useful than a Close action, because closing must not reveal
   the login form and disguise the failure as a logged-out session.
5. Keep displayed copy generic and log unexpected technical details only for
   development or monitoring.

Before treating `ErrorMessage` as a reusable modal, review its contract and
accessibility. Decide which props genuinely have defaults, correct the
`hover:` style typo, and consider focus placement, Escape handling, focus
return, and labelled/described dialog semantics. Its current name suggests an
inline message even though it behaves as a modal dialog; choose a name that
matches the intended UI.

Avoid briefly rendering the login form before the initial `/me` request has
finished. Once this works, add logout to call the backend endpoint and clear
the context user. If the authenticated application grows, consider separate
public and protected route layouts instead of putting all conditional UI in
`HomeRoute`.

Useful checks:

1. Successful login changes `HomeRoute` without a page refresh.
2. Refreshing while logged in restores the user through `/me`.
3. Refreshing with no valid cookie shows the public UI.
4. A failed `/me` request shows the error UI rather than the login form.
5. Retry performs a new check and reaches the appropriate resulting state.
6. Logout clears both the cookie and the context state.

After the behavior works, resolve the Fast Refresh lint warning by separating
the provider component from shared context and hook exports. Keep this cleanup
small and preserve the same public `useAuth` API.

## Completed foundation: authentication cookie

Authentication now uses a server-set `HttpOnly` JWT cookie instead of storing
the token in React, `localStorage`, or `sessionStorage`. Login sets the cookie,
`get_current_user` reads it, `/me` returns the authenticated user, and logout
deletes it. Credentialed frontend requests and explicit credentialed CORS are
required while the web app and API use different origins.

Cookie authentication still needs CSRF consideration. `SameSite=Lax` helps,
but sensitive state-changing routes may need an additional CSRF defense as the
application grows.

References: [FastAPI response cookies](https://fastapi.tiangolo.com/advanced/response-cookies/)
and [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).
