interface Props {
  title: string;
  subtitle?: string;
}

export const DashboardHeader = ({ title, subtitle }: Props) => (
  <div>
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </div>
);
