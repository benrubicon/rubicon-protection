/**
 * Quote-form spam rules. Edit this file to add or remove patterns.
 * A match is dropped silently: the visitor still sees the normal success
 * message, but no email is sent. Every drop is logged for review.
 */
export const spamRules = {
  /** Company field, case-insensitive substring match. */
  companyContains: ["ogden capital"],
  /** Domain part of the email address (after @), lowercased. */
  emailDomainPatterns: [/^team\.[a-z0-9-]+\.co$/],
  /** Message body. */
  messagePatterns: [/\bmy family office\b/i],
  /**
   * Drop if the form was filled faster than this. Lenient on purpose;
   * a missing or odd timing value is allowed and logged.
   */
  minFillMs: 3000,
} as const;
