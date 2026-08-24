export interface LoginData {
  username: string;
  password: string;
}

function getRequiredEnvironmentVariable(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} must be set before running the test`);
  }
  return value;
}

export function getLoginData(): LoginData {
  return {
    username: getRequiredEnvironmentVariable('USERNAME'),
    password: getRequiredEnvironmentVariable('PASSWORD'),
  };
}