'use client';

import { useState, useMemo, useEffect } from 'react';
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
import { components, StudentRequest } from '@/lib/data';

export function IssueForm({ request: initialRequest }: { request: StudentRequest }) {
  const { toast } = useToast();
  // We need to store the request in state to be able to modify it on the client
  const [request, setRequest] = useState(initialRequest);
  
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

    const updatedRequest = {
        ...request,
        status: 'issued',
        issueDate: new Date().toISOString(),
        expectedReturnDate: new Date(
        Date.now() + 14 * 24 * 60 * 60 * 1000
        ).toISOString(), // 14 days from now
    };
    
    // Simulate updating request status
    setRequest(updatedRequest)

    toast({
      title: 'Success!',
      description: `Components for ${request.refId} have been issued.`,
    });
    // In a real app, you would redirect or update UI state globally
  };
  
  if(!request) return null;

  return (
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
  );
}
