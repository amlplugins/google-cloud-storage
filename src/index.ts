/**
 * @amlplugins/google-cloud-storage
 *
 * Thin namespaced re-export of the native @google-cloud/storage SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Cloud Storage.
 */

import * as _sdk from "@google-cloud/storage";
export * from "@google-cloud/storage";
export { _sdk as sdk };
export default _sdk;
