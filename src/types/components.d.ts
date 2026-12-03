declare module '@/components/*' {
  const component: any
  export default component
}

declare module '*.css' {
  const content: { [className: string]: string }
  export default content
}
