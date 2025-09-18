'use client';

import { useState, useMemo, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { requests, components, StudentRequest } from '@/lib/data';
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
import { DamageLogModal } from '@/components/damage-log-modal';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function ReturnPage({ params }: { params: { refId: string } }) {
  const { toast } = useToast();
  // We find a copy to avoid mutating the original mock data
  const request = useMemo(() => {
    const req = requests.find((r) => r.refId === params.refId);
    return req ? (JSON.parse(JSON.stringify(req)) as StudentRequest) : null;
  }, [params.refId]);

  // State for local stock management demo
  const [localComponents, setLocalComponents] = useState(components);

  // State for checkboxes
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(
    {}
  );

  // State for damage log modal
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState({
    name: '',
    id: '',
  });

  const [formattedIssueDate, setFormattedIssueDate] = useState('');

  useEffect(() => {
    if (request) {
      const initialCheckedState = request.components.reduce((acc, comp) => {
        acc[comp.componentId] = false;
        return acc;
      }, {} as Record<string, boolean>);
      setCheckedItems(initialCheckedState);
      if (request.issueDate) {
        setFormattedIssueDate(format(new Date(request.issueDate), 'dd/MM/yyyy p'));
      }
    }
  }, [request]);

  if (!request) {
    notFound();
  }

  const handleCheckboxChange = (componentId: string, isChecked: boolean) => {
    setCheckedItems((prev) => ({ ...prev, [componentId]: isChecked }));
  };

  const handleLogDamageClick = (componentName: string, componentId: string) => {
    setSelectedComponent({ name: componentName, id: componentId });
    setModalOpen(true);
  };

  const allItemsChecked = useMemo(() => {
    if (!request) return false;
    return request.components.every((c) => checkedItems[c.componentId]);
  }, [request, checkedItems]);

  const handleReturnComponents = () => {
    // In a real app, use a server action to update Firestore
    let updatedComponents = [...localComponents];
    request.components.forEach((reqComp) => {
      updatedComponents = updatedComponents.map((dbComp) => {
        if (dbComp.id === reqComp.componentId) {
          return {
            ...dbComp,
            availableStock: dbComp.availableStock + reqComp.quantity,
          };
        }
        return dbComp;
      });
    });
    setLocalComponents(updatedComponents);

    // Simulate updating request status
    request.status = 'returned';

    toast({
      title: 'Success!',
      description: `Components for ${request.refId} have been returned.`,
    });
  };
  
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'issued': return 'default';
      case 'returned': return 'secondary';
      case 'overdue': return 'destructive';
      default: return 'outline';
    }
  };


  return (
    <>
      <DamageLogModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        componentName={selectedComponent.name}
        refId={request.refId}
      />
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Return Components for: {request.refId}</CardTitle>
            <CardDescription>
              Verify each returned item and log any damages.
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
                <strong>Issue Date:</strong>{' '}
                {formattedIssueDate || 'N/A'}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Request Status</h3>
              <Badge variant={getStatusVariant(request.status)} className="capitalize text-base">
                {request.status}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Issued Component List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {request.components.map((reqComponent, index) => (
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
                        className="text-base font-medium"
                      >
                        {reqComponent.name} (Qty: {reqComponent.quantity})
                      </label>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() =>
                        handleLogDamageClick(
                          reqComponent.name,
                          reqComponent.componentId
                        )
                      }
                    >
                      Log Damage
                    </Button>
                  </div>
                  {index < request.components.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleReturnComponents}
              disabled={!allItemsChecked || request.status === 'returned'}
            >
              {request.status === 'returned'
                ? 'All Components Returned'
                : 'Confirm Full Return'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
