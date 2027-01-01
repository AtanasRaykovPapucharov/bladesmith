/** ISO codes; names come from Intl.DisplayNames in the active language. */
export const countryCodes = ['BG', 'AL', 'AR', 'AT', 'AU', 'BA', 'BE', 'BR', 'CA', 'CH', 'CN', 'CZ', 'DE', 'DK', 'EG', 'ES', 'FI', 'FR', 'GB', 'GR', 'HR', 'HU', 'ID', 'IN', 'IT', 'JP', 'KR', 'MK', 'MX', 'NL', 'NO', 'NP', 'PL', 'PT', 'RO', 'RS', 'RU', 'SE', 'SI', 'SK', 'TH', 'TR', 'TW', 'UA', 'US', 'ZA']
export function countryName (code, locale) { if (!code) return ''; try { return new Intl.DisplayNames([locale], { type: 'region' }).of(code) } catch { return code } }
