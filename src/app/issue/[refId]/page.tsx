import { notFound } from 'next/navigation';
import { requests } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IssueForm } from './issue-form';
import { use } from 'react';
import { format } from 'date-fns';

export default function IssuePage({ params }: { params: Promise<{ refId: string }> }) {
  const { refId } = use(params);
  const request = requests.find((r) => r.refId === refId);

  if (!request) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Issue Components for: {request.refId}</CardTitle>
          <CardDescription>
            Review the request and check off items as you issue them.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="font-semibold">Student Details</h3>
            <p>
              <strong>Name:</strong> {request.studentName}
            </p>
            <p>
              <strong>Roll No:</strong> {request.rollNo}
            </p>
            <p>
              <strong>Submission Date:</strong>{' '}
              {format(new Date(request.submissionDate), 'dd/MM/yyyy p')}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Request Status</h3>
            <p>
              <strong>Status:</strong>{' '}
              <span className="font-bold text-destructive capitalize">
                {request.status}
              </span>
            </p>
          </div>
        </CardContent>
      </Card>
      <IssueForm request={request} />
    </div>
  );
}
