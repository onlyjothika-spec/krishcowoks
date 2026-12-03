import { toast } from "sonner";

export const ContactAction = ({ href, external, missing, className = "", testId, children, label }) => {
  if (href) {
    return (
      <a href={href} className={className} data-testid={testId} aria-label={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} data-testid={testId} aria-label={label}
      onClick={() => toast.info(`${missing} will be added soon.`, { description: "Please use the enquiry form for now." })}>
      {children}
    </button>
  );
};
