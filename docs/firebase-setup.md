# Firebase Setup — ATM GROUP

Firebase project ID: `smart-atm-group`

## Services planned

- Firebase Authentication — secure user sign-in
- Cloud Firestore — central application data
- Firebase Storage — employee photos/documents and generated files
- Firebase App Check — additional client integrity protection where supported

## Roles

- `super_admin`
- `admin`
- `hr`
- `supervisor`

## Security requirements

- Never store passwords directly in Firestore.
- Never commit Firebase private credentials/service-account keys to Git.
- Enforce authorization server-side / through Firestore Security Rules.
- Supervisor access must be restricted to assigned operational data.
- Sensitive changes must be auditable.
- Production configuration must use environment secrets.

## Next setup step

The application code will reference Firebase configuration through environment variables. The actual Firebase web configuration values will be added by the project owner in the deployment environment and must not be committed as secrets.
