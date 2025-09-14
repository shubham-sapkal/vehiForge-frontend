// import { Helmet } from 'react-helmet';
import react from 'react'


type Props = {
  description?: string;
  children: React.ReactNode;
  title?: string;
  className?: string
};

export const PageContainer = ({ className = "",  title, description, children }: Props) => (

  <div className={className}>

    <title>{title}</title>
    <meta name="description" content={description} />

    {children}
  </div>

);