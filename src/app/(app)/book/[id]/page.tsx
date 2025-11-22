'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { notFound } from 'next/navigation';
import { rentalItems, type RentalItem } from '@/lib/placeholder-images';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart, Download, CircleCheck, Loader2 } from 'lucide-react';
import { Bill } from '@/components/bill';

const formSchema = z.object({
  address: z.string().min(10, 'Please enter a full delivery address.'),
  paymentMethod: z.enum(['card', 'cash', 'transfer'], {
    required_error: 'You need to select a payment method.',
  }),
});

export default function BookPage({ params: { id } }: { params: { id: string } }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [bookingComplete, setBookingComplete] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const price = searchParams.get('price');
  
  const item = rentalItems.find((i) => i.id === id);
  
  if (!item) {
    notFound();
  }

  const finalPrice = price ? parseFloat(price) : item.price;
  const isPurchase = rentalItems.find(i => i.id === id)?.category !== 'tools' && rentalItems.find(i => i.id === id)?.category !== 'other';

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      address: '123 Kisan Nagar, Anaj Mandi, Punjab 141001',
      paymentMethod: 'card',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsProcessing(true);
    console.log({
      itemId: item?.id,
      finalPrice,
      ...values,
    });
    
    setTimeout(() => {
        toast({
          title: 'Booking Confirmed!',
          description: `Your rental of ${item.name} has been successfully booked.`,
        });
        setBookingComplete(true);
        setIsProcessing(false);
    }, 1500);
  }

  const handleDownload = async () => {
    setIsDownloading(true);
    const billElement = document.getElementById('bill-to-download');
    if (billElement) {
        try {
            const canvas = await html2canvas(billElement, { scale: 2 });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'px', [canvas.width, canvas.height]);
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`bill-${item.name.toLowerCase().replace(/ /g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`);
        } catch (error) {
            console.error("Error generating PDF:", error);
            toast({
                variant: 'destructive',
                title: "Download Failed",
                description: "Could not generate the bill. Please try again."
            })
        }
    }
    setIsDownloading(false);
  };

  if (bookingComplete) {
    const billDetails = {
      item: item.name,
      transactionType: isPurchase ? 'Sale' : 'Rental',
      price: finalPrice,
      unit: item.unit,
      ownerName: item.owner.name,
      renterName: 'Kisan Kumar', // Logged in user
      date: new Date().toLocaleDateString(),
    };
    
    return (
        <div className="container mx-auto flex max-w-2xl items-start justify-center gap-8 py-8 md:items-center">
            <Card className="w-full">
                <CardHeader className="items-center text-center">
                    <CircleCheck className="h-16 w-16 text-green-500" />
                    <CardTitle className="text-2xl">Booking Successful!</CardTitle>
                    <CardDescription>
                        Your {isPurchase ? 'purchase' : 'rental'} of <span className="font-semibold text-primary">{item.name}</span> has been confirmed.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-muted-foreground">A confirmation has been sent to your registered contact details. You can download the bill below.</p>
                </CardContent>
                <CardFooter className="flex-col gap-4">
                    <Button onClick={handleDownload} disabled={isDownloading} className="w-full">
                        {isDownloading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Download className="mr-2 h-4 w-4" />
                        )}
                        Download Bill
                    </Button>
                    <Button variant="outline" onClick={() => router.push('/rent')} className="w-full">
                        Back to Rentals
                    </Button>
                </CardFooter>
            </Card>

            {/* Hidden bill for PDF generation */}
            <div className="absolute -left-[9999px] top-0">
                <div id="bill-to-download" className="p-4">
                    <Bill {...billDetails} />
                </div>
            </div>
        </div>
    )
  }


  return (
    <div className="container mx-auto flex max-w-2xl items-center justify-center py-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl">Confirm Your {isPurchase ? 'Purchase' : 'Booking'}</CardTitle>
          <CardDescription>
            Finalize the details for your {isPurchase ? 'purchase' : 'rental'} of{' '}
            <span className="font-semibold text-primary">{item.name}</span>.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <div className="rounded-md border bg-muted p-4">
                <p className="text-sm font-medium text-muted-foreground">Final Price</p>
                <p className="text-3xl font-bold">
                  Rs {finalPrice.toFixed(2)}{' '}
                  <span className="text-base font-normal">/ {item.unit}</span>
                </p>
              </div>

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Your full address" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Payment Method</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="card" />
                          </FormControl>
                          <FormLabel className="font-normal">Credit/Debit Card</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="cash" />
                          </FormControl>
                          <FormLabel className="font-normal">Cash on Delivery</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="transfer" />
                          </FormControl>
                          <FormLabel className="font-normal">Bank Transfer (UPI)</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={isProcessing}>
                 {isProcessing ? (
                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                 ) : (
                    <ShoppingCart className="mr-2 h-4 w-4" />
                 )}
                Confirm & {isPurchase ? 'Purchase' : 'Book'}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
