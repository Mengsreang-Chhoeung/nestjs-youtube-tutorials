export type AppConfig = {
  NODE_ENV: 'development' | 'production' | 'test';
  PORT: number;
  DEBUG: boolean;
  API_KEY: string;
};

// Runs once at startup. It reports every problem, then stops the application.
export function validateEnv(env: Record<string, unknown>): AppConfig {
  const problems: string[] = [];
  const { NODE_ENV = 'development', PORT = '3000', DEBUG = 'false', API_KEY = '' } = env;

  if (NODE_ENV !== 'development' && NODE_ENV !== 'production' && NODE_ENV !== 'test') {
    problems.push('NODE_ENV must be development, production, or test');
  }

  const port = Number(PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    problems.push('PORT must be a number from 1 to 65535');
  }

  // Boolean("false") is true, so compare the text.
  if (DEBUG !== 'true' && DEBUG !== 'false') problems.push('DEBUG must be true or false');

  if (typeof API_KEY !== 'string' || API_KEY.length < 16) {
    problems.push('API_KEY is required, with at least 16 characters');
  }

  if (NODE_ENV === 'production' && DEBUG === 'true') {
    problems.push('DEBUG must be false in production');
  }

  // Never put the values in the message: one of them is a secret.
  if (problems.length > 0) {
    throw new Error(`Invalid configuration:\n- ${problems.join('\n- ')}`);
  }

  return {
    NODE_ENV: NODE_ENV as AppConfig['NODE_ENV'],
    PORT: port,
    DEBUG: DEBUG === 'true',
    API_KEY: API_KEY as string,
  };
}
