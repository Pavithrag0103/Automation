type Level = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

function emit(level: Level, message: string, meta?: unknown): void {
  const ts = new Date().toISOString();
  const metaPart = meta !== undefined ? ` ${JSON.stringify(meta)}` : '';
  console.log(`[${ts}] [${level}] ${message}${metaPart}`);
}

export const logger = {
  info:  (msg: string, meta?: unknown) => emit('INFO',  msg, meta),
  warn:  (msg: string, meta?: unknown) => emit('WARN',  msg, meta),
  error: (msg: string, meta?: unknown) => emit('ERROR', msg, meta),
  debug: (msg: string, meta?: unknown) => emit('DEBUG', msg, meta),
};
