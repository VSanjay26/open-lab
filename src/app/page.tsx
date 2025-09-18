import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { requests } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

export default function Home() {
  const pendingRequests = requests.filter((req) => req.status === 'pending');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Student Requests</CardTitle>
        <CardDescription>
          These requests are awaiting component issuance.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ref ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Roll No</TableHead>
              <TableHead>Submission Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingRequests.length > 0 ? (
              pendingRequests.map((request) => (
                <TableRow key={request.refId}>
                  <TableCell className="font-medium">
                    <Button variant="link" asChild className="p-0">
                      <Link href={`/issue/${request.refId}`}>{request.refId}</Link>
                    </Button>
                  </TableCell>
                  <TableCell>{request.studentName}</TableCell>
                  <TableCell>{request.rollNo}</TableCell>
                  <TableCell>
                    {format(new Date(request.submissionDate), 'dd/MM/yyyy')}
                  </TableCell>
                  <TableCell>
                    <Badge variant="destructive" className="capitalize">
                      {request.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No pending requests.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
