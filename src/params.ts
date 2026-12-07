import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
  /** Only matches the literal `url` segment, so `/` aliases `/url`. */
  url: (param) => (param === 'url' ? param : undefined),
});
