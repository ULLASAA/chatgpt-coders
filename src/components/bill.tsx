'use client';

import { Icons } from '@/components/icons';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from '@/components/ui/table';

type BillProps = {
  item: string;
  transactionType: 'Rental' | 'Sale';
  price: number;
  unit: string;
  ownerName: string;
  renterName: string;
  date: string;
};

export function Bill({ item, transactionType, price, unit, ownerName, renterName, date }: BillProps) {
  const transactionId = `FH-${Date.now().toString().slice(-6)}`;
  const taxRate = 0.18; // 18% GST
  const subtotal = price;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <Card className="w-[600px] border-2 border-primary/20 font-sans shadow-2xl">
      <CardHeader className="bg-muted/50 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icons.logo className="h-10 w-10 text-primary" />
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold">farmerhive</h1>
              <p className="text-sm text-muted-foreground">Peer-to-Peer Marketplace</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-semibold uppercase tracking-wider text-primary">{transactionType === 'Sale' ? 'Invoice' : 'Rental Bill'}</h2>
            <p className="text-sm text-muted-foreground">{transactionId}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase text-muted-foreground">Billed To</h3>
            <p className="font-bold">{renterName}</p>
            <p className="text-sm">123 Kisan Nagar, Anaj Mandi</p>
            <p className="text-sm">Punjab 141001, India</p>
          </div>
          <div className="text-right">
            <h3 className="mb-1 text-sm font-semibold uppercase text-muted-foreground">Date of Issue</h3>
            <p className="font-medium">{date}</p>
          </div>
        </div>

        <Separator className="my-6" />

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-3/5">Description</TableHead>
              <TableHead className="text-right">Unit Price</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>
                <div className="font-medium">{item}</div>
                <div className="text-sm text-muted-foreground">
                  {transactionType} provided by {ownerName}
                </div>
              </TableCell>
              <TableCell className="text-right">Rs {price.toFixed(2)} / {unit}</TableCell>
              <TableCell className="text-right">Rs {subtotal.toFixed(2)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <div className="mt-6 flex justify-end">
          <div className="w-full max-w-xs">
            <div className="flex justify-between">
              <p className="text-muted-foreground">Subtotal</p>
              <p>Rs {subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between">
              <p className="text-muted-foreground">GST (18%)</p>
              <p>Rs {tax.toFixed(2)}</p>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-bold text-lg">
              <p>Total</p>
              <p>Rs {total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 p-6 text-center text-xs text-muted-foreground">
        Thank you for using farmerhive! For any support, contact us at 1800-200-5555. This is a computer-generated document.
      </CardFooter>
    </Card>
  );
}
