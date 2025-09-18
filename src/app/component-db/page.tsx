'use client';

import { useState } from 'react';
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
import { components as initialComponents, Component } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { AddComponentModal } from '@/components/add-component-modal';

export default function ComponentDBPage() {
  const [components, setComponents] = useState<Component[]>(initialComponents);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddComponent = (newComponent: Omit<Component, 'id'>) => {
    setComponents((prevComponents) => [
      ...prevComponents,
      { ...newComponent, id: `c${prevComponents.length + 1}` },
    ]);
  };

  return (
    <>
      <AddComponentModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onAddComponent={handleAddComponent}
      />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Component Inventory</CardTitle>
            <CardDescription>
              Complete inventory of all components in the lab.
            </CardDescription>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>Add Component</Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">S.No</TableHead>
                <TableHead>Component Name</TableHead>
                <TableHead className="text-right">Total Quantity</TableHead>
                <TableHead className="text-right">Available Quantity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {components.map((component, index) => (
                <TableRow key={component.id}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>{component.name}</TableCell>
                  <TableCell className="text-right">
                    {component.totalQuantity}
                  </TableCell>
                  <TableCell className="text-right">
                    {component.availableStock}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
