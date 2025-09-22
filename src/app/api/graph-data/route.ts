import { NextRequest, NextResponse } from 'next/server';

export interface GraphData {
  type: 'pie' | 'bar';
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor?: string | string[];
      borderColor?: string | string[];
      borderWidth?: number;
    }[];
  };
  title: string;
}

export interface DashboardData {
  dashboardId: string;
  title: string;
  charts: GraphData[];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  const dashboardId = searchParams.get('dashboardId') || 'dashboard-1';
  const startDate = searchParams.get('startDate');
  const endDate = searchParams.get('endDate');

  // Simulate token validation
  if (!token || token !== 'valid-token-123') {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  let dashboardData: DashboardData;

  switch (dashboardId) {
    case 'dashboard-1':
      dashboardData = {
        dashboardId: 'dashboard-1',
        title: 'Sales Analytics Dashboard',
        charts: [
          {
            type: 'pie',
            title: 'Sales Distribution by Category',
            data: {
              labels: ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports'],
              datasets: [{
                label: 'Sales (%)',
                data: [35, 25, 20, 15, 5],
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
                borderColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
                borderWidth: 2
              }]
            }
          },
          {
            type: 'bar',
            title: 'Monthly Revenue (2024)',
            data: {
              labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
              datasets: [{
                label: 'Revenue ($)',
                data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 32000, 26000, 35000, 31000, 38000],
                backgroundColor: '#36A2EB',
                borderColor: '#36A2EB',
                borderWidth: 1
              }]
            }
          }
        ]
      };
      break;

    case 'dashboard-2':
      dashboardData = {
        dashboardId: 'dashboard-2',
        title: 'Marketing Performance Dashboard',
        charts: [
          {
            type: 'bar',
            title: 'Campaign Performance by Channel',
            data: {
              labels: ['Social Media', 'Email', 'PPC', 'Organic', 'Direct', 'Referral'],
              datasets: [{
                label: 'Conversions',
                data: [450, 320, 280, 180, 120, 90],
                backgroundColor: '#10B981',
                borderColor: '#10B981',
                borderWidth: 1
              }]
            }
          },
          {
            type: 'pie',
            title: 'Traffic Sources Distribution',
            data: {
              labels: ['Organic Search', 'Direct', 'Social Media', 'Email', 'Referral', 'Paid Search'],
              datasets: [{
                label: 'Traffic (%)',
                data: [40, 25, 15, 10, 5, 5],
                backgroundColor: ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#6366F1'],
                borderColor: ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#6366F1'],
                borderWidth: 2
              }]
            }
          }
        ]
      };
      break;

    case 'dashboard-3':
      dashboardData = {
        dashboardId: 'dashboard-3',
        title: 'Customer Analytics Dashboard',
        charts: [
          {
            type: 'bar',
            title: 'Customer Acquisition by Month',
            data: {
              labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
              datasets: [{
                label: 'New Customers',
                data: [150, 180, 220, 190, 250, 280, 320, 300, 270, 310, 290, 350],
                backgroundColor: '#F59E0B',
                borderColor: '#F59E0B',
                borderWidth: 1
              }]
            }
          },
          {
            type: 'pie',
            title: 'Customer Segments',
            data: {
              labels: ['Premium', 'Standard', 'Basic', 'Enterprise'],
              datasets: [{
                label: 'Customers (%)',
                data: [15, 45, 30, 10],
                backgroundColor: ['#DC2626', '#2563EB', '#059669', '#7C3AED'],
                borderColor: ['#DC2626', '#2563EB', '#059669', '#7C3AED'],
                borderWidth: 2
              }]
            }
          },
          {
            type: 'bar',
            title: 'Customer Satisfaction Score',
            data: {
              labels: ['Q1', 'Q2', 'Q3', 'Q4'],
              datasets: [{
                label: 'Satisfaction Score',
                data: [4.2, 4.5, 4.3, 4.7],
                backgroundColor: '#10B981',
                borderColor: '#10B981',
                borderWidth: 1
              }]
            }
          }
        ]
      };
      break;

    default:
      dashboardData = {
        dashboardId: 'dashboard-1',
        title: 'Sales Analytics Dashboard',
        charts: []
      };
  }

  return NextResponse.json({
    success: true,
    data: dashboardData,
    filters: {
      startDate: startDate || '2024-01-01',
      endDate: endDate || '2024-12-31'
    }
  });
}
