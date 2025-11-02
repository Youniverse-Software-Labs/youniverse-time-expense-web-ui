export const environment = {
  production: true,
  frontendVersion: '1.9',
  apiUrl: 'https://server.youniverse.world/api/v1',
  invoice_apiUrl: 'https://invoicing.youniverse.world/api/v1/',
  internalPoliciesUrl:
    'https://mollfamily.sharepoint.com/sites/InterneProzesseundUnternehmensrichtlinien',
  oauth: {
    clientId: 'c766dcac-8573-473b-ade6-0f0c2c6d5956',
    tenantId: '49419910-b998-4795-8014-760d87d4222a',
    redirectUri: 'https://www.youniverse.world/',
    authority:
      'https://login.microsoftonline.com/49419910-b998-4795-8014-760d87d4222a',
    scopes: [
      'profile',
      'email',
      'api://c766dcac-8573-473b-ade6-0f0c2c6d5956/Backend.Access',
      'Directory.Read.All',
    ],
  },
};
