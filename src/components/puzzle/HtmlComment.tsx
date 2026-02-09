// Server component to render HTML comments visible in View Source
export default function HtmlComment({ text }: { text: string }) {
  // Using a template element with dangerouslySetInnerHTML to inject the comment
  // This will be visible when users View Source
  return (
    <template
      dangerouslySetInnerHTML={{
        __html: `<!-- ${text} -->`,
      }}
    />
  );
}
