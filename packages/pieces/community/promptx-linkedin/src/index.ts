import {
  createPiece,
  OAuth2PropertyValue,
  PieceAuth,
} from '@activepieces/pieces-framework';
import { createShareUpdate } from './lib/actions/create-share-update';
import { createCompanyUpdate } from './lib/actions/create-company-update';
import { createCustomApiCallAction } from '@activepieces/pieces-common';
import { linkedinCommon } from './lib/common';

export const promptXLinkedInAuth = PieceAuth.OAuth2({
  authUrl: 'https://www.linkedin.com/oauth/v2/authorization',
  tokenUrl: 'https://www.linkedin.com/oauth/v2/accessToken',
  required: true,
  scope: [
    'w_member_social',
    'w_organization_social',
    'rw_organization_admin',
    'openid',
    'email',
    'profile',
  ],
});

export const promptXLinkedIn = createPiece({
  displayName: 'PromptX LinkedIn',
  description: 'Connect and network with professional',
  auth: promptXLinkedInAuth,
  minimumSupportedRelease: '0.36.1',
  logoUrl: 'https://cdn.activepieces.com/pieces/linkedin.png',
  authors: ['rupalbarman'],
  actions: [
    createShareUpdate,
    createCompanyUpdate,
    createCustomApiCallAction({
      auth: promptXLinkedInAuth,
      baseUrl: () => {
        return linkedinCommon.baseUrl;
      },
      authMapping: async (auth) => {
        return {
          Authorization: `Bearer ${(auth as OAuth2PropertyValue).access_token}`,
        };
      },
    }),
  ],
  triggers: [],
});
