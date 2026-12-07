/**
 * Generates a document title to include the page title, a separator, and the app name.
 * If no title is provided, then only the app name is returned without any formatting.
 *
 * @param title Current page title
 * @returns Document title
 */
export function documentTitle(title?: string) {
  return title
    ? title + " :: " + import.meta.env.VITE_APP_NAME
    : import.meta.env.VITE_APP_NAME;
}
