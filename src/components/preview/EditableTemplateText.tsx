import { displayValue } from "@/lib/eventForm";

export function EditableTemplateText({
  template,
  values,
}: {
  template: string;
  values: Record<string, string>;
}) {
  const tokenPattern = /\{\{([a-zA-Z]+)\}\}/g;
  const parts: Array<{ text: string; token?: string }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(template)) !== null) {
    if (match.index > lastIndex) parts.push({ text: template.slice(lastIndex, match.index) });
    parts.push({ text: displayValue(values[match[1]] ?? ""), token: match[1] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < template.length) parts.push({ text: template.slice(lastIndex) });

  return <>{parts.map((part, index) => part.token ? <b key={`${part.token}-${index}`}>{part.text}</b> : <span key={index}>{part.text}</span>)}</>;
}
