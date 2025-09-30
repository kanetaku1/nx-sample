//@ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  // Use this to set Nx-specific options
  // See: https://nx.dev/recipes/next/next-config-setup
  nx: {},

  compiler: {
    // For other options, see https://styled-components.com/docs/tooling#babel-plugin
    styledComponents: true,
  },

  // Enable transpilation of monorepo packages
  transpilePackages: ['@my-monorepo/utils', '@my-monorepo/ui-components'],

  // Webpack configuration for module resolution
  webpack: (config, { isServer, dev }) => {
    // Ensure proper module resolution for monorepo packages
    if (dev) {
      // Development: prioritize src files
      config.resolve.conditionNames = ['@my-monorepo/source', 'development', 'import', 'module', 'browser', 'default'];
    } else {
      // Production: use dist files
      config.resolve.conditionNames = ['production', 'import', 'module', 'browser', 'default'];
    }
    
    return config;
  },
};

const plugins = [
  // Add more Next.js plugins to this list if needed.
  withNx,
];

module.exports = composePlugins(...plugins)(nextConfig);
