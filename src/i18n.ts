import {getRequestConfig} from 'next-intl/server';
 
// A list of all locales that are supported
export const locales = ['en', 'hi', 'kn', 'te'];
 
export default getRequestConfig(async ({locale}) => {
  return {
    messages: (await import(`../messages/${locale}.json`)).default
  };
});