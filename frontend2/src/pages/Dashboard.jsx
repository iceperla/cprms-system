import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import PageHeader from '../components/PageHeader';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <PageHeader
        title="Garage Management System"
        subtitle="Select a module to continue"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          title="Cars"
          description="Register and manage vehicles"
          onClick={() => navigate('/cars')}
        />

        <Card
          title="Services"
          description="Garage service catalog"
          onClick={() => navigate('/services')}
        />

        <Card
          title="Service Records"
          description="Track services per car"
          onClick={() => navigate('/records')}
        />

        <Card
          title="Payments"
          description="Record customer payments"
          onClick={() => navigate('/payments')}
        />

        <Card
          title="Reports"
          description="Daily service reports"
          onClick={() => navigate('/reports')}
        />
      </div>
    </div>
  );
}
