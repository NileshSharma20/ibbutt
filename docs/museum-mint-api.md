# Museum mint API

The museum frontend is complete, but it intentionally does not simulate an NFT
mint. A live deployment needs a server-side mint service configured through:

```env
REACT_APP_MUSEUM_MINT_API=https://your-api.example.com/museum/mint
```

The server owns collection authority, metadata selection, supply controls, and
pricing. Never expose an authority private key in this React application.

## Request

```http
POST /museum/mint
Content-Type: application/json
```

```json
{
  "walletAddress": "Solana wallet public key",
  "tierId": "bare-minimum"
}
```

Supported tier IDs and server-enforced USD prices:

| Tier ID | Price |
| --- | ---: |
| `bare-minimum` | $4.20 |
| `nice-ish` | $6.90 |
| `meaning-of-cheeks` | $42.00 |
| `nice-one` | $69.00 |
| `full-send` | $420.00 |
| `hr-violation` | $690.00 |
| `benefactor` | $4,200.00 |
| `executive-producer` | $6,900.00 |

The server must ignore any client-provided price and use its own tier table.
For fixed USD pricing, use a server-verified USDC transfer or calculate SOL
from a trusted price source when preparing the transaction.

## Response

Return a recent, serialized, base64-encoded Solana transaction for the connected
wallet to sign:

```json
{
  "transaction": "BASE64_SERIALIZED_TRANSACTION",
  "network": "mainnet-beta",
  "mintAddress": "OPTIONAL_MINT_PUBLIC_KEY",
  "certificateId": "OPTIONAL_PUBLIC_CERTIFICATE_ID"
}
```

The transaction should include payment and NFT mint instructions atomically so
the user cannot pay without receiving the artifact.

The frontend signs the transaction, waits for confirmation, then unlocks:

- a tier-specific praise and roast;
- X/Twitter, Facebook, WhatsApp, and Telegram sharing;
- copyable share text;
- a downloadable museum certificate.

## Production requirements

- Validate the requested wallet and tier.
- Rate-limit and authenticate API traffic.
- Enforce supply and one-mint rules server-side.
- Use immutable metadata storage.
- Keep mint/payment instructions atomic.
- Return errors without leaking internal details.
- Record transaction signatures idempotently.
- Obtain legal review for sale terms, refunds, taxes, and supported countries.
