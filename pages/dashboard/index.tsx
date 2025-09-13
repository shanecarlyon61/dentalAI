'use client';

import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  CreditCard, 
  TrendingUp, 
  Users, 
  FileText,
  Calendar,
  Download
} from 'lucide-react';

export default function DashboardPage() {
  const { t } = useTranslation('common');

  // Mock user data
  const user = {
    name: 'Rodriguez',
    credits: 750,
    totalCredits: 1000,
    plan: 'Professional',
    monthlyUsage: 245,
    lastLogin: '2025-01-02'
  };

  const stats = [
    {
      title: 'Total Credits',
      value: user.credits.toLocaleString(),
      subtitle: `of ${user.totalCredits.toLocaleString()}`,
      icon: CreditCard,
      progress: (user.credits / user.totalCredits) * 100,
      color: 'text-blue-500'
    },
    {
      title: 'Monthly Usage',
      value: user.monthlyUsage.toString(),
      subtitle: 'diagnoses this month',
      icon: TrendingUp,
      color: 'text-green-500'
    },
    {
      title: 'Total Patients',
      value: '1,234',
      subtitle: 'analyzed',
      icon: Users,
      color: 'text-purple-500'
    },
    {
      title: 'Reports Generated',
      value: '567',
      subtitle: 'this month',
      icon: FileText,
      color: 'text-orange-500'
    }
  ];

  const recentActivity = [
    { id: 1, type: 'diagnosis', patient: 'Patient #1234', time: '2 hours ago', status: 'completed' },
    { id: 2, type: 'purchase', amount: '$299', time: '1 day ago', status: 'success' },
    { id: 3, type: 'diagnosis', patient: 'Patient #1233', time: '2 days ago', status: 'completed' },
    { id: 4, type: 'report', patient: 'Patient #1232', time: '3 days ago', status: 'downloaded' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome */}
        <div>
          <h1 className="text-3xl font-bold">
            {t('dashboard.welcome')} {user.name}
          </h1>
          <p className="text-muted-foreground">
            Here's an overview of your account activity and usage.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.subtitle}
                  </p>
                  {stat.progress && (
                    <Progress value={stat.progress} className="mt-2" />
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your latest diagnoses and transactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">
                        {activity.type === 'diagnosis' ? `Diagnosis for ${activity.patient}` :
                         activity.type === 'purchase' ? `Credit purchase ${activity.amount}` :
                         `Report for ${activity.patient}`}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {activity.time}
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      activity.status === 'completed' ? 'bg-green-100 text-green-700' :
                      activity.status === 'success' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {activity.status}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common tasks and shortcuts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full justify-start" variant="outline">
                <CreditCard className="mr-2 h-4 w-4" />
                Purchase Credits
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Reports
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                View Invoices
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Users className="mr-2 h-4 w-4" />
                Patient Management
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Usage Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Usage Trend</CardTitle>
            <CardDescription>
              Track your diagnosis activity over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center bg-muted rounded-lg">
              <p className="text-muted-foreground">Usage chart will be implemented here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? 'es', ['common'])),
    },
  };
};