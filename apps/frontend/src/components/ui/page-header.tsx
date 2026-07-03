type PageHeaderProps = {
  description: string;
  title: string;
};

export function PageHeader({ description, title }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </div>
  );
}
