// Taken from 
// https://medium.com/@sampsonjoliver/importing-html-files-from-typescript-bd1c50909992
// 22. 12. 2026

declare module '*.html' {
  const value: string;
  export default value
}