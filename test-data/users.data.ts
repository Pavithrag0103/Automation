export interface UserCredentials {
  username: string;
  password: string;
}

export const testUsers = {
  standard: {
    username: process.env['STANDARD_USER'] ?? 'standard_user',
    password: process.env['USER_PASSWORD'] ?? 'secret_sauce',
  } satisfies UserCredentials,

  lockedOut: {
    username: 'locked_out_user',
    password: process.env['USER_PASSWORD'] ?? 'secret_sauce',
  } satisfies UserCredentials,

  problemUser: {
    username: 'problem_user',
    password: process.env['USER_PASSWORD'] ?? 'secret_sauce',
  } satisfies UserCredentials,
} as const;
