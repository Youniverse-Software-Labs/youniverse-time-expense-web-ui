export const environment = {
  production: false,
  frontendVersion: '1.9',
  apiUrl: 'http://localhost:8080/api/v1',
  invoice_apiUrl: 'http://localhost:3000/api/v1/',
  internalPoliciesUrl:
    'https://mollfamily.sharepoint.com/sites/InterneProzesseundUnternehmensrichtlinien',
  oauth: {
    clientId: 'bd0f3d3f-a9c6-48d2-82bb-7e9687968a64',
    tenantId: '49419910-b998-4795-8014-760d87d4222a',
    redirectUri: '/',
    authority:
      'https://login.microsoftonline.com/49419910-b998-4795-8014-760d87d4222a',
    scopes: [
      'api://bd0f3d3f-a9c6-48d2-82bb-7e9687968a64/Time.Read',
      'profile',
      'email',
      'Directory.Read.All',
    ],
  },
};
