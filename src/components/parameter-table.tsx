type Parameter = {
  label: string;
  value: string;
};

type ParameterTableProps = {
  heading: string;
  parameters: readonly Parameter[];
  className?: string;
};

export function ParameterTable({
  heading,
  parameters,
  className,
}: ParameterTableProps) {
  return (
    <div className={className}>
      <h2 className="border-b border-foreground pb-2 font-bold">{heading}</h2>
      <dl>
        {parameters.map((parameter) => (
          <div
            key={parameter.label}
            className="flex items-baseline gap-2 border-b border-border py-2.5"
          >
            <dt className="text-sm text-muted-foreground">{parameter.label}</dt>
            <span
              aria-hidden="true"
              className="flex-1 border-b border-dotted border-foreground/40"
            />
            <dd className="readout font-semibold whitespace-nowrap">
              {parameter.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
