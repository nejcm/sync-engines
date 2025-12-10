import { AuthConfig } from 'convex/server'

export default {
  providers: [
    {
      // Keep env names aligned with the frontend configuration to avoid
      // missing-identity issues when Convex cannot talk to Auth0.
      applicationID:
        process.env.AUTH0_CLIENT_ID ||
        process.env.NEXT_PUBLIC_AUTH_CLIENT ||
        '',
      domain:
        process.env.AUTH0_DOMAIN || process.env.NEXT_PUBLIC_AUTH_DOMAIN || '',
    },
  ],
} satisfies AuthConfig
