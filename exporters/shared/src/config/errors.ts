type ConfigErrorOptions = {
  cause?: unknown;
};

export class ConfigError extends Error {
  declare cause?: unknown;

  constructor(message: string, options?: ConfigErrorOptions) {
    super(message);
    this.name = 'ConfigError';

    if (options?.cause !== undefined) {
      this.cause = options.cause;
    }
  }
}
