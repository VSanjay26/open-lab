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
import { components } from '@/lib/data';

export default function ComponentDBPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Component Inventory</CardTitle>
        <CardDescription>
          Complete inventory of all components in the lab.
        </CardDescription>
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
  );
}
