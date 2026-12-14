/**
 * Protocol constants for ai-business-os.
 *
 * This module is the editable source of truth for protocol metadata.
 * The standalone index.html contains the same constants inline so the
 * downloaded file keeps working offline without a module loader.
 */
export const AI_BUSINESS_OS_PROTOCOL =
  "Offline-first double-entry accounting protocol with connected sales, purchasing, inventory, customer balances, cash/bank accounts, payroll, and deterministic Persian assistant reports";
// Protocol text describes implemented systems only; planned online
// features must not be added here until they actually ship.

/** Semantic version of the save/protocol contract. */
export const AI_BUSINESS_OS_PROTOCOL_VERSION = "0.1.0";

/**
 * Recommended interval, in seconds, for reviewing balance, content,
 * and save compatibility. 7200 seconds = 2 hours during active
 * development; it never upgrades a save automatically.
 */
export const PROTOCOL_UPGRADE_FREQUENCY = 7200;
