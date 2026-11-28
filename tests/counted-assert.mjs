// node:assert/strict, but every call is counted, so a suite can report how many
// checks actually ran. A check that gets deleted or skipped lowers the number.
import assert from 'node:assert/strict';

let n = 0;

export default new Proxy(assert, {
  apply: (target, self, args) => (n++, Reflect.apply(target, self, args)),
  get: (target, key) =>
    typeof target[key] === 'function' ? (...args) => (n++, target[key](...args)) : target[key],
});

export const checks = () => n;
