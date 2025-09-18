'use client';

import { useState, useMemo, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { requests, components } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

export default function IssuePage({ params }: { params: { refId: string } }) {
  const { toast } = useToast();
  const request = requests.find((r) => r.refId === params.refId);

  // Since we can't mutate server data, we manage stock locally for demo
  const [localComponents, setLocalComponents] = useState(components);

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(
    {}
  );

  useEffect(() => {
    // Initialize checked state
    if (request) {
      const initialCheckedState = request.components.reduce((acc, comp) => {
        acc[comp.componentId] = false;
        return acc;
      }, {} as Record<string, boolean>);
      setCheckedItems(initialCheckedState);
    }
  }, [request]);

  if (!request) {
    notFound();
  }

  const handleCheckboxChange = (componentId: string, isChecked: boolean) => {
    setCheckedItems((prev) => ({ ...prev, [componentId]: isChecked }));
  };

  const allItemsChecked = useMemo(() => {
    if (!request) return false;
    return request.components.every((c) => checkedItems[c.componentId]);
  }, [request, checkedItems]);

  const handleIssueComponents = () => {
    // In a real app, this would be a server action to update Firestore
    let updatedComponents = [...localComponents];
    request.components.forEach((reqComp) => {
      updatedComponents = updatedComponents.map((dbComp) => {
        if (dbComp.id === reqComp.componentId) {
          return {
            ...dbComp,
            availableStock: dbComp.availableStock - reqComp.quantity,
          };
        }
        return dbComp;
      });
    });
    setLocalComponents(updatedComponents);

    // Simulate updating request status
    request.status = 'issued';
    request.issueDate = new Date().toISOString();
    request.expectedReturnDate = new Date(
      Date.now() + 14 * 24 * 60 * 60 * 1000
    ).toISOString(); // 14 days from now

    toast({
      title: 'Success!',
      description: `Components for ${request.refId} have been issued.`,
    });
    // In a real app, you would redirect or update UI state globally
  };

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
              {new Date(request.submissionDate).toLocaleString()}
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

      <Card>
        <CardHeader>
          <CardTitle>Component List</CardTitle>
          <CardDescription>
            Only issue components if there is sufficient stock.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {request.components.map((reqComponent, index) => {
              const componentDetails = localComponents.find(
                (c) => c.id === reqComponent.componentId
              );
              return (
                <div key={reqComponent.componentId}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Checkbox
                        id={reqComponent.componentId}
                        checked={checkedItems[reqComponent.componentId]}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange(
                            reqComponent.componentId,
                            checked as boolean
                          )
                        }
                      />
                      <label
                        htmlFor={reqComponent.componentId}
                        className="text-base font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {reqComponent.name} (Qty: {reqComponent.quantity})
                      </label>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      [In Stock: {componentDetails?.availableStock ?? 'N/A'}]
                    </span>
                  </div>
                  {index < request.components.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleIssueComponents}
            disabled={!allItemsChecked || request.status !== 'pending'}
          >
            {request.status === 'pending' ? 'Issue All Components' : 'Issued'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
