# Xero Accounting API — Q&A

> Based on [Xero Accounting API official docs](https://developer.xero.com/documentation/api/accounting/overview)

---

## C1. How would you prove that the Xero API connection is working before checking invoices?

Call **`GET https://api.xero.com/connections`** (the OAuth 2.0 token introspection endpoint / Xero's `GET /Connections` endpoint) to verify:

1. **Token validity** — a 200 response confirms the access token is not expired and authenticates correctly.
2. **Tenant authorisation status** — the returned JSON includes `tenantId`, `tenantType` (e.g. `ORGANISATION`), `createdDateUtc`, etc., confirming the app is authorised against an organisation.
3. **Basic API connectivity** — the request reaches the Xero gateway layer: network, TLS, and DNS are all working.

Example verification:

```http
GET https://api.xero.com/connections
Authorization: Bearer <access_token>
```

Expected response (200 OK):

```json
[
  {
    "id": "…",
    "authEventId": "…",
    "tenantId": "<your-tenant-id>",
    "tenantType": "ORGANISATION",
    "createdDateUtc": "…",
    "updatedDateUtc": "…"
  }
]
```

**Why check `/Connections` first instead of jumping straight to `/Invoices`?**
- `/Connections` is a lightweight endpoint with minimal data — it lets you quickly separate network/auth issues from business-logic issues.
- If Connections succeeds but Invoices fails, the problem is likely at the business layer (insufficient scopes, no data in the org, etc.)

---

## C2. If `/connections` works but `GET /Invoices` fails, what would you check?

A layered checklist:

| Layer | What to check | How to check |
|-------|---------------|-------------|
| **Auth / Authorisation** | Does the token have the right scopes for Accounting API? | Verify `scope` includes `accounting.transactions`; check the refresh token is still valid |
| **Tenant** | Is the correct `Xero-tenant-id` being sent? | Compare with the `tenantId` returned by `/connections` |
| **Endpoint URL** | Are you hitting the right environment? | Confirm the URL is `api.xero.com/api.xero/…` not `api.xero.com/…` or a different environment |
| **HTTP method** | Is the method correct? | Invoices uses `GET`, not `POST`, `PUT`, etc. |
| **Request params** | Are the parameters valid? | e.g. malformed `where` clause or `page` value |
| **Org status** | Is the Xero organisation active? | The org might be suspended, not activated, or on an expired trial |
| **Rate limit** | Have you been throttled? | Check response header `X-RateLimit-Remaining` — if 0, you're rate limited |
| **Error log** | What error message does Xero return? | Inspect the response body fields: `Type`, `Title`, `Detail`, `Errors` |

A typical curl diagnostics command:

```bash
curl -s -w "\n%{http_code}" -H "Authorization: Bearer $TOKEN" \
     -H "Xero-tenant-id: $TENANT_ID" \
     -H "Accept: application/json" \
     "https://api.xero.com/api.xero/Invoices"
```

---

## C3. What endpoint would you call to check invoices?

**`GET https://api.xero.com/api.xero/Invoices`**

```
GET /api.xero/Invoices
```

Common optional query parameters:

| Parameter | Purpose | Example |
|-----------|---------|---------|
| `where` | Filter conditions | `where="Status == \"AUTHORISED\""` |
| `order` | Sort order | `order="Date DESC"` |
| `page` | Pagination (100 per page) | `page=1` |
| `includeArchived` | Include archived invoices | `includeArchived=false` |
| `createdByMyApp` | Only invoices created by this app | `createdByMyApp=true` |

Example request:

```http
GET https://api.xero.com/api.xero/Invoices?where=Status=="DRAFT"&page=1
Authorization: Bearer <access_token>
Xero-tenant-id: <tenant_id>
```

---

## C4. How would you check one specific invoice?

**`GET https://api.xero.com/api.xero/Invoices/{InvoiceID}`**

`InvoiceID` is a UUID (GUID) that Xero assigns to every invoice.

Example:

```http
GET https://api.xero.com/api.xero/Invoices/12345678-1234-1234-1234-123456789012
Authorization: Bearer <access_token>
Xero-tenant-id: <tenant_id>
```

> **Note:** Xero also supports querying by **InvoiceNumber** (e.g. `INV-0001`), but the path parameter `{InvoiceID}` accepts UUIDs only. To search by number, use the `where` parameter:
> ```
> GET /api.xero/Invoices?where=InvoiceNumber=="INV-0001"
> ```
> This returns an array, so you still need to extract the first element. Using InvoiceID directly is the preferred approach.

---

## C5. If the Invoice API returns 429 Too Many Requests, how should the backend handle it?

**Xero rate-limit policy:**

- **Per-tenant limit:** 60 requests per minute per organisation (~1 req/s average)
- **Per-connection limit:** 10 requests per minute per connection (app + org pair) **to the same endpoint**

When a 429 is returned, the response header includes `Retry-After` (in seconds).

### Recommended handling flow

```
Backend receives 429
  │
  ├─ 1. Read the Retry-After header (if present, wait that many seconds)
  │
  ├─ 2. Retry with exponential backoff
  │     Retry 1: wait 1s
  │     Retry 2: wait 2s
  │     Retry 3: wait 4s
  │     Retry 4: wait 8s
  │     ... (max backoff recommended at 60s, 3–5 retries)
  │
  ├─ 3. Ensure idempotency
  │     Retrying GET requests is naturally safe (idempotent).
  │     For POST/PUT requests, use the IdempotencyKey header
  │     to prevent duplicate invoice creation.
  │
  └─ 4. Final failure strategy
       If all retries are exhausted and 429 persists → degrade:
           • Log an alert
           • Enqueue the request into a delay queue
           • Where possible, batch requests to reduce endpoint calls
```

### Sample code (Python)

```python
import time
import requests

MAX_RETRIES = 5

def xero_get_invoices(tenant_id, token):
    url = "https://api.xero.com/api.xero/Invoices"
    headers = {
        "Authorization": f"Bearer {token}",
        "Xero-tenant-id": tenant_id,
        "Accept": "application/json",
    }

    for attempt in range(1, MAX_RETRIES + 1):
        resp = requests.get(url, headers=headers)

        if resp.status_code == 429:
            retry_after = int(resp.headers.get("Retry-After", 2 ** attempt))
            wait = min(retry_after, 60)  # cap at 60s
            time.sleep(wait)
            continue

        resp.raise_for_status()
        return resp.json()

    raise Exception("Xero API rate limit exceeded after retries")
```

### Preventive measures (to reduce 429s)

| Measure | Description |
|---------|-------------|
| **Local caching** | Cache infrequently-changed data (e.g. invoices) locally (Redis) to reduce redundant calls |
| **Batch requests** | Use Xero's `SummarizeErrors=false` parameter to submit multiple line items in one call |
| **Queue processing** | Move non-real-time operations (e.g. invoice sync) to a message queue with batch processing |
| **Monitoring** | Track the `X-RateLimit-Remaining` header and throttle locally as the value approaches 0 |
| **Webhooks** | Use Xero Webhooks to receive change notifications instead of polling |
