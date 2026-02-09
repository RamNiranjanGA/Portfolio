interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export default function SectionWrapper({ 
  id, 
  children,
  className = '',
  title 
}: SectionWrapperProps) {
  return (
    <section id={id} className={`section-wrapper ${className}`}>
      <div className="section-inner">
        {title && (
          <h2 className="section-title">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
