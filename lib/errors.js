// Turns Supabase's English error messages into ones the family can read in their own language
export const errText = (error, t) => {
  const m = error?.message || '';
  if (/invalid login credentials/i.test(m)) return t('errLogin');
  if (/fetch|network|load failed/i.test(m)) return t('errNet');
  return m;
};
