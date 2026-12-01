export interface FnScope { id: number; notes: Promise<string>[] }
export interface FnState { next: number; stack: FnScope[] }

export function openScope(s: FnState): FnScope {
  const scope = { id: s.next++, notes: [] };
  s.stack.push(scope);
  return scope;
}
export const currentScope = (s: FnState) => s.stack[s.stack.length - 1];