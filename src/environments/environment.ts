export const environment = {
  production: false,
  frontendVersion: '1.9',
  apiUrl: 'http://localhost:8080/api/v1',
  invoice_apiUrl: 'http://localhost:3000/api/v1/',
  internalPoliciesUrl:
    'https://example.com',
  oauth: {
    clientId: 'xxxxxx-client-id',
    tenantId: 'xxxxxx-tenant-id',
    redirectUri: '/',
    authority:
      'https://login.microsoftonline.com/xxxxxx-tenant-id',
    scopes: [
      'api://xxxxxx-client-id/Time.Read',
      'profile',
      'email',
      'Directory.Read.All',
    ],
  },
};
