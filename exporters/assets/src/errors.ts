export { ConfigError } from '@alma-oss/spirit-exporter-shared/config';

export class FigmaApiError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'FigmaApiError';
  }
}

export class AssetDiscoveryError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'AssetDiscoveryError';
  }
}
