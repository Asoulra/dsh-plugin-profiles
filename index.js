/**
 * Plugin Profiles - VSCode-style plugin profile management for DSH
 * 
 * Host half: minimal - the Client UI handles profile management
 * using ctx.remote.pluginManager directly.
 */

export function apply() {
  // The Host plugin is minimal - all logic is in the Client UI
  // which uses ctx.remote.pluginManager to enable/disable plugins.
  return () => {};
}
