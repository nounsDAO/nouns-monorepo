import type { Components } from 'react-markdown';

// Keeps only the language class of a code block. The class is made from text of the description, and that
// text must not choose any other class of this site.
const languageClass = (className?: string) => className?.match(/^language-[^\t\n\f\r ]+/)?.[0];

export const markdownComponents: Components = {
  code: ({ className, children }) => <code className={languageClass(className)}>{children}</code>,
};
