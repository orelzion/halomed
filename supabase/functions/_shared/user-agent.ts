// Wikimedia blocks or throttles clients that don't identify themselves with a
// descriptive User-Agent that includes a way to reach the operator.
export const OUTBOUND_HEADERS = {
  'User-Agent': 'HaLomeid/1.0 (https://halomed.vercel.app/)',
};
