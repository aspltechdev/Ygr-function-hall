import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertBookingInquirySchema, type InsertBookingInquiry } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";

export default function BookingSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertBookingInquiry>({
    resolver: zodResolver(insertBookingInquirySchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      eventDate: "",
      eventType: "",
      guestCount: 0,
      message: ""
    }
  });

  const createBookingInquiry = useMutation({
    mutationFn: async (data: InsertBookingInquiry) => {
      const response = await apiRequest("POST", "/api/booking-inquiries", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent Successfully!",
        description: "Thank you for your inquiry. We will contact you within 24 hours.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/booking-inquiries"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send inquiry. Please try again.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: InsertBookingInquiry) => {
    createBookingInquiry.mutate(data);
  };

  // Mock calendar data
  const currentDate = new Date();
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const bookedDates = [3, 7, 10, 15, 22, 28]; // Mock booked dates
  const availableDates = Array.from({ length: daysInMonth }, (_, i) => i + 1).filter(
    date => !bookedDates.includes(date)
  );

  return (
    <section id="booking" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="booking-title">
            Book Your <span className="text-gold-400">Event</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="booking-subtitle">
            Check availability and secure your date with YGR Function Hall
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Booking Form */}
            <div className="bg-gray-900 rounded-2xl p-8">
              <h3 className="text-2xl font-playfair font-semibold mb-6 text-gold-400" data-testid="form-title">
                Inquiry Form
              </h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="booking-form">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">First Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter first name" 
                              className="bg-gray-800 border-gray-700 text-white focus:ring-gold-500 focus:border-gold-500"
                              data-testid="input-firstName"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Last Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter last name" 
                              className="bg-gray-800 border-gray-700 text-white focus:ring-gold-500 focus:border-gold-500"
                              data-testid="input-lastName"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Email Address</FormLabel>
                        <FormControl>
                          <Input 
                            type="email"
                            placeholder="Enter email address" 
                            className="bg-gray-800 border-gray-700 text-white focus:ring-gold-500 focus:border-gold-500"
                            data-testid="input-email"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Phone Number</FormLabel>
                        <FormControl>
                          <Input 
                            type="tel"
                            placeholder="Enter phone number" 
                            className="bg-gray-800 border-gray-700 text-white focus:ring-gold-500 focus:border-gold-500"
                            data-testid="input-phone"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="eventDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Event Date</FormLabel>
                          <FormControl>
                            <Input 
                              type="date"
                              className="bg-gray-800 border-gray-700 text-white focus:ring-gold-500 focus:border-gold-500"
                              data-testid="input-eventDate"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="eventType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Event Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-gray-800 border-gray-700 text-white focus:ring-gold-500 focus:border-gold-500" data-testid="select-eventType">
                                <SelectValue placeholder="Select event type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="wedding">Wedding</SelectItem>
                              <SelectItem value="reception">Reception</SelectItem>
                              <SelectItem value="corporate">Corporate Event</SelectItem>
                              <SelectItem value="birthday">Birthday</SelectItem>
                              <SelectItem value="engagement">Engagement</SelectItem>
                              <SelectItem value="cultural">Cultural Program</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="guestCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Expected Guest Count</FormLabel>
                        <FormControl>
                          <Input 
                            type="number"
                            placeholder="Number of guests" 
                            min="1"
                            max="500"
                            className="bg-gray-800 border-gray-700 text-white focus:ring-gold-500 focus:border-gold-500"
                            data-testid="input-guestCount"
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Additional Requirements</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your special requirements..."
                            rows={4}
                            className="bg-gray-800 border-gray-700 text-white focus:ring-gold-500 focus:border-gold-500"
                            data-testid="textarea-message"
                            {...field}
                            value={field.value || ''}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gold-500 hover:bg-gold-600 text-black font-semibold"
                    disabled={createBookingInquiry.isPending}
                    data-testid="button-submit-inquiry"
                  >
                    {createBookingInquiry.isPending ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Inquiry
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
            
            {/* Quick Contact Options */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-playfair font-semibold mb-6 text-gold-400" data-testid="quick-contact-title">
                  Quick Contact
                </h3>
                <div className="space-y-6">
                  <a 
                    href="https://wa.me/919787332953" 
                    className="flex items-center p-6 bg-green-600 rounded-xl hover:bg-green-700 transition-colors duration-300 group"
                    data-testid="link-whatsapp-booking"
                  >
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.325"/>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">WhatsApp Booking</div>
                      <div className="text-sm opacity-80">Instant response via WhatsApp</div>
                      <div className="text-sm font-bold">097873 32953</div>
                    </div>
                  </a>
                  
                  <a 
                    href="tel:+919787332953" 
                    className="flex items-center p-6 bg-gold-500 rounded-xl hover:bg-gold-600 transition-colors duration-300 group"
                    data-testid="link-call-directly"
                  >
                    <div className="w-12 h-12 bg-black bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-black">Call Directly</div>
                      <div className="text-sm text-black opacity-80">Speak to our booking team</div>
                      <div className="text-sm font-bold text-black">097873 32953</div>
                    </div>
                  </a>
                </div>
              </div>
              
              {/* Availability Calendar Preview */}
              <div className="bg-gray-900 rounded-2xl p-6">
                <h4 className="text-lg font-playfair font-semibold mb-4 text-gold-400" data-testid="calendar-title">
                  Check Availability
                </h4>
                <div className="text-sm text-gray-300 mb-4">Available dates this month:</div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs" data-testid="availability-calendar">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-2 text-gray-500">{day}</div>
                  ))}
                  
                  {/* Empty cells for first week offset */}
                  {Array.from({ length: firstDayOfWeek }, (_, i) => (
                    <div key={`empty-${i}`} className="p-2"></div>
                  ))}
                  
                  {/* Calendar dates */}
                  {Array.from({ length: daysInMonth }, (_, i) => {
                    const date = i + 1;
                    const isBooked = bookedDates.includes(date);
                    const isAvailable = !isBooked;
                    
                    return (
                      <div 
                        key={date}
                        className={`p-2 rounded text-white cursor-pointer ${
                          isAvailable 
                            ? 'bg-green-600 hover:bg-green-700' 
                            : 'bg-red-600'
                        }`}
                        data-testid={`calendar-date-${date}`}
                      >
                        {date}
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between text-xs mt-4 text-gray-400">
                  <span data-testid="legend-available">
                    <span className="inline-block w-3 h-3 bg-green-600 rounded mr-1"></span>Available
                  </span>
                  <span data-testid="legend-booked">
                    <span className="inline-block w-3 h-3 bg-red-600 rounded mr-1"></span>Booked
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
