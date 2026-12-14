# @mrphilipp7/active-directory

A TypeScript-first Active Directory client for Node.js: log users in, look up users and groups, and check group membership over LDAP. It's a modern successor to the `activedirectory` package, with promises instead of callbacks, readable values, and nested group membership resolved by the server.

[Documentation](https://mrphilipp7.github.io/active-directory) · [GitHub](https://github.com/mrphilipp7/active-directory) · [npm](https://www.npmjs.com/package/@mrphilipp7/active-directory)

## Highlights

- Log in with `jdoe`, `jdoe@corp.com`, `CORP\jdoe` or a distinguished name, and learn **why** a login failed (locked out, password expired…)
- Find users, groups, or anything else with an LDAP filter
- Nested group membership in one query
- Automatic paging past AD's 1,000-result limit
- Typed results and errors, one runtime dependency

## Install

```sh
npm install @mrphilipp7/active-directory
```

Requires Node.js 22 or later.

## Quick start

```ts
import { createActiveDirectory } from '@mrphilipp7/active-directory';

const ad = createActiveDirectory({
  url: 'ldaps://dc1.corp.example.com',
  baseDN: 'DC=corp,DC=example,DC=com',
  username: 'svc-app@corp.example.com',
  password: process.env.AD_PASSWORD ?? '',
});

const result = await ad.authenticate('jdoe', 'their-password');

if (result.ok) {
  console.log(`Welcome, ${result.user.displayName}`);
} else {
  console.log(result.reason); // e.g. 'invalid_credentials', 'account_locked'
}
```

See the [full documentation](https://mrphilipp7.github.io/active-directory) for the complete API.
