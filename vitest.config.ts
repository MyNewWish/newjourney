import { configDefaults, defineConfig } from 'vitest/config';

// Agent worktrees live under .claude/worktrees and must not run from the main checkout.
export default defineConfig({ test: { exclude: [...configDefaults.exclude, '.claude/**'] } });
