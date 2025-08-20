type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-12 text-center">
      <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary tracking-tight">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl mx-auto text-lg text-foreground/80">
        {description}
      </p>
    </div>
  );
}
