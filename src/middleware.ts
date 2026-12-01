import { defineMiddleware } from 'astro:middleware';
import { openScope, type FnState } from './lib/footnotes';

export const onRequest = defineMiddleware((ctx, next) => {
  const fn: FnState = { next: 0, stack: [] };
  openScope(fn); // page-level scope (id 0)
  ctx.locals.fn = fn;
  return next();
});