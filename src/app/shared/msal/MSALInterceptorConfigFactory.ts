import { MsalInterceptorConfiguration } from '@azure/msal-angular';
import { InteractionType } from '@azure/msal-browser';
import { environment } from '../../../environments/environment';

export function MSALInterceptorConfigFactory(): MsalInterceptorConfiguration {
  const protectedResourceMap = new Map<string, Array<string>>();
  protectedResourceMap.set(environment.apiUrl, environment.oauth.scopes);
  protectedResourceMap.set(
    environment.invoice_apiUrl,
    environment.oauth.scopes
  );
  protectedResourceMap.set(
    'https://finance-service.youniverse.world/api/v1',
    environment.oauth.scopes
  );

  protectedResourceMap.set(
    'https://invoicing.youniverse.world/api/v1',
    environment.oauth.scopes
  );

  return {
    interactionType: InteractionType.Redirect,
    protectedResourceMap,
  };
}
