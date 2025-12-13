"use client";

import { useState, useEffect } from "react";
import { format, parseISO, addDays, isSameDay } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { Loader2, ArrowLeft, Clock, Mail, User, Flame, AlertTriangle, Lock, Phone, ChevronDown, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface BookingWidgetProps {
  productName?: string;
  basePrice?: number;
  cartKey?: string;
  orderPrefix?: string;
}

// --- ANIMÁCIÓS KONFIGURÁCIÓ (Vajpuha mozgásért) ---
const springAnim = {
    type: "spring",
    stiffness: 400,
    damping: 30
} as const; // <--- Így az egész objektumot "befagyasztod"

// =====================================================================
// CHECKOUT FORM (MOST MÁR 2 LÉPCSŐS + SMOOTH ANIMÁCIÓ)
// =====================================================================
function CheckoutForm({ 
  totalPrice, 
  onSuccess, 
  onBack, 
  formData, 
  setFormData 
}: { 
  totalPrice: number, 
  onSuccess: () => Promise<void>, 
  onBack: () => void,
  formData: any,
  setFormData: any
}) {
  const stripe = useStripe();
  const elements = useElements();
  
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // ÚJ STATE: Látszik-e már a kártyás rész?
  const [showPayment, setShowPayment] = useState(false);

  // Validálás és Tovább a fizetéshez
  const handleContinueToPayment = (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.name || !formData.email || !formData.phone) {
          setErrorMessage("Please fill in all personal details first.");
          return;
      }
      setErrorMessage(null);
      setShowPayment(true); // Ez indítja az animációt
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        payment_method_data: {
            billing_details: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone
            }
        }
      },
      redirect: "if_required", 
    });

    if (error) {
      setErrorMessage(error.message || "An unknown error occurred");
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      await onSuccess(); 
    }
  };

  return (
    <div className="space-y-6">
       
       {/* ÖSSZEGZŐ KÁRTYA */}
       <motion.div 
         initial={{ opacity: 0, y: 10 }} 
         animate={{ opacity: 1, y: 0 }} 
         className="bg-blue-50 border-2 border-blue-100 p-4 rounded-xl flex items-center justify-between"
       >
           <div>
               <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">Total to pay</p>
               <p className="text-3xl font-black text-[#003399]">€{totalPrice}</p>
           </div>
           <div className="bg-white p-2.5 rounded-xl text-[#003399] border border-blue-100 shadow-sm">
                <Lock size={22}/>
           </div>
       </motion.div>

       {/* SZEMÉLYES ADATOK FORM */}
       <motion.div layout transition={springAnim} className="space-y-4">
         <div className="relative group">
            <User className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-[#003399] transition-colors" size={18} />
            <input type="text" required disabled={showPayment} className="w-full pl-10 p-3 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 focus:border-[#003399] focus:ring-1 focus:ring-[#003399] outline-none transition disabled:bg-slate-50 disabled:text-slate-500" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
         </div>
         
         <div className="relative group">
            <Mail className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-[#003399] transition-colors" size={18} />
            <input type="email" required disabled={showPayment} className="w-full pl-10 p-3 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 focus:border-[#003399] focus:ring-1 focus:ring-[#003399] outline-none transition disabled:bg-slate-50 disabled:text-slate-500" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
         </div>
         
         <div className="relative group">
            <Phone className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-[#003399] transition-colors" size={18} />
            <input type="tel" required disabled={showPayment} className="w-full pl-10 p-3 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 focus:border-[#003399] focus:ring-1 focus:ring-[#003399] outline-none transition disabled:bg-slate-50 disabled:text-slate-500" placeholder="Mobile Number" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
         </div>
       </motion.div>

       {/* GOMB: VAGY "CONTINUE" VAGY HIBAÜZENET */}
       <AnimatePresence mode="wait">
           {!showPayment ? (
               <motion.div 
                 key="continue-btn"
                 initial={{ opacity: 0 }} 
                 animate={{ opacity: 1 }} 
                 exit={{ opacity: 0, height: 0 }}
               >
                   {errorMessage && (
                        <div className="p-3 mb-3 bg-red-50 text-red-600 text-sm rounded-lg font-bold border border-red-100 flex items-center gap-2">
                            <AlertTriangle size={16}/> {errorMessage}
                        </div>
                   )}
                   <button 
                     onClick={handleContinueToPayment}
                     className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-[0.15em] bg-slate-900 hover:bg-slate-800 text-white shadow-lg flex justify-center items-center gap-2 transition-all active:scale-[0.98]"
                   >
                     Continue to Payment <ChevronDown size={16} />
                   </button>
               </motion.div>
           ) : (
               // --- ITT JÖN A FIZETÉS (LEGÖRDÜLŐ ANIMÁCIÓ) ---
               <motion.form 
                 key="payment-form"
                 onSubmit={handleSubmit}
                 initial={{ opacity: 0, height: 0 }}
                 animate={{ opacity: 1, height: "auto" }}
                 transition={springAnim}
                 className="overflow-hidden"
               >
                   <div className="pt-2 pb-4">
                       <div className="flex items-center gap-2 mb-4 text-green-600 font-bold text-sm bg-green-50 p-2 rounded-lg">
                           <CheckCircle2 size={16} /> Personal details saved
                           <button type="button" onClick={() => setShowPayment(false)} className="ml-auto text-xs underline text-slate-500 hover:text-slate-800">Edit</button>
                       </div>

                       {/* STRIPE PAYMENT ELEMENT */}
<div className="border border-slate-200 p-4 rounded-xl bg-slate-50 mb-6">
   {/* A 'payment_method_types: ['card']' beállítás miatt itt 
       automatikusan megjelenik az Apple/Google Pay gomb a kártyamezők felett, 
       ha a böngésző támogatja. */}
   <PaymentElement id="payment-element" options={{ layout: "tabs" }} />
</div>
                       {errorMessage && (
                         <div className="p-3 mb-4 bg-red-50 text-red-600 text-sm rounded-lg font-bold border border-red-100 flex items-center gap-2">
                            <AlertTriangle size={16}/> {errorMessage}
                         </div>
                       )}

                       <button 
                         type="submit" 
                         disabled={!stripe || isProcessing} 
                         className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-[0.15em] bg-[#1BAA5A] hover:bg-[#158848] border-b-4 border-[#127a3f] text-white shadow-xl flex justify-center items-center gap-2 transform active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                       >
                        {isProcessing ? <Loader2 className="animate-spin" /> : `Pay €${totalPrice} & Book`}
                      </button>

                      <p className="text-center text-xs text-slate-400 font-medium flex items-center justify-center gap-1 mt-3">
                        <Lock className="w-3 h-3" /> Payments processed securely by Stripe
                      </p>
                   </div>
               </motion.form>
           )}
       </AnimatePresence>

       {!showPayment && (
            <button type="button" onClick={onBack} className="w-full text-center text-slate-400 text-xs font-bold hover:text-slate-600">
                Go back to tickets
            </button>
       )}
    </div>
  );
}

// =====================================================================
// FŐ WIDGET KOMPONENS
// =====================================================================
export default function BookingWidget({ 
  productName = "Ticket", 
  basePrice = 35, 
  cartKey = "booking_cart", 
  orderPrefix = "TKT"
}: BookingWidgetProps) {
  
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [clientSecret, setClientSecret] = useState<string>(""); 

  useEffect(() => {
    if (!date) return;
    async function fetchAndFilterSlots() {
      setIsLoadingSlots(true);
      setAvailableSlots([]); 
      try {
        const dateStr = format(date!, "yyyy-MM-dd");
        const { data: allSlots } = await supabase.from('time_slots').select('time').eq('is_active', true).order('display_order', { ascending: true });
        const { data: blockedData } = await supabase.from('blocked_slots').select('time').eq('product_name', productName).eq('date', dateStr);

        if (allSlots) {
            let slots = allSlots.map(s => s.time);
            const blockedTimes = blockedData?.map(b => b.time) || [];
            slots = slots.filter(time => !blockedTimes.includes(time));

            const now = new Date();
            const parisTimeStr = now.toLocaleString("en-US", { timeZone: "Europe/Paris" });
            const parisDate = new Date(parisTimeStr); 
            const selectedDateStr = format(date!, "yyyy-MM-dd");
            const parisDateStr = format(parisDate, "yyyy-MM-dd");

            if (selectedDateStr === parisDateStr) {
                const currentHour = parisDate.getHours();
                const currentMin = parisDate.getMinutes();
                const cutoffMinutes = (currentHour * 60) + currentMin + 15; 
                slots = slots.filter(timeSlot => {
                    const [slotHourStr, slotMinStr] = timeSlot.split(":");
                    const slotTotalMinutes = (parseInt(slotHourStr) * 60) + parseInt(slotMinStr);
                    return slotTotalMinutes > cutoffMinutes;
                });
            }
            setAvailableSlots(slots);
        }
      } catch (error) {
        console.error("Error fetching slots:", error);
      } finally {
        setIsLoadingSlots(false);
      }
    }
    fetchAndFilterSlots();
  }, [date, productName]); 
  
  const tomorrow = addDays(new Date(), 1); 
  const [tickets, setTickets] = useState({ adult: 1, children: 0, infant: 0 });
  const PRICES = { adult: basePrice, children: 0, infant: 0 };
  const totalTickets = tickets.adult + tickets.children + tickets.infant;
  const totalPrice = (tickets.adult * PRICES.adult) + (tickets.children * PRICES.children);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isLoaded, setIsLoaded] = useState(false); 
  const [isInitializingPayment, setIsInitializingPayment] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem(cartKey);
    if (savedData) {
        try {
            const parsed = JSON.parse(savedData);
            if (parsed.tickets) setTickets(parsed.tickets);
            if (parsed.formData) setFormData(parsed.formData);
        } catch (e) { console.error(e); }
    }
    setIsLoaded(true);
  }, [cartKey]);

  useEffect(() => {
    if (isLoaded) {
        const cartState = { tickets, date: date ? date.toISOString() : null, selectedSlot, formData };
        localStorage.setItem(cartKey, JSON.stringify(cartState));
    }
  }, [tickets, date, selectedSlot, formData, isLoaded, cartKey]);

  const hasAdult = tickets.adult > 0;
  const updateTicket = (type: keyof typeof tickets, delta: number) => {
    if (delta > 0 && totalTickets >= 9) { alert("Max 9 tickets."); return; }
    setTickets(prev => ({ ...prev, [type]: Math.max(0, prev[type] + delta) }));
  };

  const handleGoToCheckout = async () => {
      if(!date || !selectedSlot) return;
      if(!hasAdult) { alert("Adult ticket required."); return; }
      
      setIsInitializingPayment(true);

      try {
        const res = await fetch("/api/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: totalPrice }),
        });

        const data = await res.json();
        
        if (data.clientSecret) {
            setClientSecret(data.clientSecret);
            setStep(2);
        } else {
            alert("Payment initialization failed. Please try again.");
        }

      } catch (error) {
          console.error("Payment init error:", error);
          alert("Something went wrong initializing payment.");
      } finally {
          setIsInitializingPayment(false);
      }
  };

  const handleSuccess = async () => {
    const numericId = Math.floor(100000 + Math.random() * 900000).toString();

    try {
        const { error } = await supabase
            .from('orders')
            .insert([{ 
                order_id: numericId,
                product_name: productName,
                customer_name: formData.name,
                email: formData.email,
                phone: formData.phone,
                date: date ? date.toISOString() : null,
                time: selectedSlot,
                tickets: tickets,
                total_price: totalPrice
            }]);

        if (error) throw error;

        localStorage.removeItem(cartKey);

        const params = new URLSearchParams({
            productName: productName,
            date: date ? date.toISOString() : "",
            time: selectedSlot || "",
            guests: totalTickets.toString(),
            email: formData.email,
            total: totalPrice.toString(),
            orderId: numericId
        });

        router.push(`/success?${params.toString()}`);

    } catch (error) {
        console.error("Supabase Save Error:", error);
        alert("Payment successful, but order save failed. Please contact support.");
    }
  };

  if (!isLoaded) return <div className="bg-white h-96 rounded-2xl animate-pulse border border-slate-200"></div>;

  const isSellingFastDate = date && isSameDay(date, tomorrow);
  const showUrgency = isSellingFastDate && availableSlots.length > 0;

  return (
    <div className="bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-slate-200 overflow-hidden relative lg:sticky lg:top-28 z-30 font-sans mx-auto w-full">
      
      <div className="bg-[#003399] p-5 text-white relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="font-serif text-xl md:text-2xl tracking-wide font-bold text-white">
                {step === 1 ? "Select Date & Tickets" : "Secure Checkout"}
            </h3>
            
            {step === 1 && (
                <div className="flex items-center gap-2 mt-1">
                     <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                     </span>
                     <span className="text-[10px] uppercase tracking-wider font-bold text-green-300">Live Availability</span>
                </div>
            )}
        </div>
      </div>

      <div className="p-4 md:p-6 bg-white">
        <AnimatePresence mode="wait">
          
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              
              <div className="flex justify-center border-b-2 border-slate-100 pb-4">
                <DayPicker
                  mode="single"
                  selected={date}
                  onSelect={(d) => { setDate(d); setSelectedSlot(null); }}
                  disabled={{ before: new Date() }}
                  modifiers={{ sellingFast: tomorrow }}
                  modifiersClassNames={{
                    sellingFast: "after:content-[''] after:absolute after:bottom-1 after:right-1 after:w-1.5 after:h-1.5 after:bg-red-500 after:rounded-full after:animate-pulse font-bold text-slate-900",
                    selected: "bg-[#003399] !text-white hover:bg-[#002a80] !font-bold rounded-full after:hidden", 
                    today: "text-[#003399] font-black",
                    disabled: "text-slate-300 font-normal"
                  }}
                  className="p-0 !font-bold text-slate-900" 
                />
              </div>

              {showUrgency && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-50 border border-red-100 rounded-lg p-3 flex items-center gap-3 animate-pulse">
                      <div className="bg-red-100 p-1.5 rounded-full"><Flame className="w-4 h-4 text-red-600 fill-red-600" /></div>
                      <div>
                          <p className="text-red-700 font-bold text-xs uppercase tracking-wide">Almost Sold Out</p>
                          <p className="text-red-600/80 text-xs">Only a few tickets left for tomorrow!</p>
                      </div>
                  </motion.div>
              )}

              {date && (
                <div className="overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                  <label className="text-xs font-black text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Clock size={16} className="text-[#003399]" strokeWidth={2.5}/> Entry Time
                  </label>
                  
                  {isLoadingSlots ? (
                    <div className="flex gap-2 justify-center py-4 text-slate-400 text-sm"><Loader2 className="animate-spin" /> Checking availability...</div>
                  ) : (
                    <div className="grid grid-cols-4 gap-2">
                        {availableSlots.map((time) => (
                            <button key={time} onClick={() => setSelectedSlot(time)}
                            className={cn("py-3 text-sm font-extrabold rounded-lg border-2 transition-all duration-200", selectedSlot === time ? "bg-[#003399] text-white border-[#003399] shadow-md transform scale-105" : "bg-white text-slate-700 border-slate-200 hover:border-[#003399] hover:text-[#003399]")}>{time}</button>
                        ))}
                        {availableSlots.length === 0 && (
                             <div className="col-span-4 bg-slate-100 border-2 border-slate-200 p-6 rounded-xl text-center">
                                <p className="text-base font-black text-slate-800 uppercase tracking-wider mb-1">Sold Out</p>
                                <p className="text-xs text-slate-500 font-medium">No tickets available for this date.</p>
                             </div>
                        )}
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-3">
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div><span className="block font-black text-slate-900 text-sm">Adult</span><span className="text-xs text-slate-600 font-bold">Age 18+ • €{PRICES.adult}</span></div>
                    <div className="flex items-center gap-3 bg-white px-2 py-1.5 rounded-lg border-2 border-slate-200 shadow-sm">
                      <button onClick={() => updateTicket('adult', -1)} className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-900 font-black text-xl rounded-full hover:bg-slate-100">-</button>
                      <span className="font-black text-lg w-4 text-center text-slate-900">{tickets.adult}</span>
                      <button onClick={() => updateTicket('adult', 1)} className="w-8 h-8 flex items-center justify-center text-[#003399] hover:text-[#002a80] font-black text-xl rounded-full hover:bg-blue-50">+</button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div><span className="block font-black text-slate-900 text-sm">Children</span><span className="text-xs text-slate-600 font-bold">Age 4-17 • FREE</span></div>
                    <div className="flex items-center gap-3 bg-white px-2 py-1.5 rounded-lg border-2 border-slate-200 shadow-sm">
                      <button onClick={() => updateTicket('children', -1)} className="w-8 h-8 flex items-center justify-center text-slate-500 font-black text-xl">-</button>
                      <span className="font-black text-lg w-4 text-center text-slate-900">{tickets.children}</span>
                      <button onClick={() => updateTicket('children', 1)} className="w-8 h-8 flex items-center justify-center text-[#003399] font-black text-xl">+</button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div><span className="block font-black text-slate-900 text-sm">Infant</span><span className="text-xs text-[#1BAA5A] font-bold">Age 0-3 • FREE</span></div>
                    <div className="flex items-center gap-3 bg-white px-2 py-1.5 rounded-lg border-2 border-slate-200 shadow-sm">
                      <button onClick={() => updateTicket('infant', -1)} className="w-8 h-8 flex items-center justify-center text-slate-500 font-black text-xl">-</button>
                      <span className="font-black text-lg w-4 text-center text-slate-900">{tickets.infant}</span>
                      <button onClick={() => updateTicket('infant', 1)} className="w-8 h-8 flex items-center justify-center text-[#003399] font-black text-xl">+</button>
                    </div>
                  </div>
              </div>
              
              {!hasAdult && totalTickets > 0 && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-xs font-bold animate-pulse">
                   <AlertTriangle size={16} /><span>Children/Infants cannot book without an Adult.</span>
                </div>
              )}

              <div className="flex justify-between items-end border-t-2 border-dashed border-slate-200 pt-4">
                 <div><p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Total Payable</p><p className="font-bold text-slate-900 text-lg">{totalTickets} Tickets</p></div>
                 <span className="font-serif text-5xl font-black text-[#003399] tracking-tight">€{totalPrice}</span>
              </div>

              <button onClick={handleGoToCheckout} disabled={!date || !selectedSlot || isInitializingPayment || !hasAdult} className={cn("w-full py-4 rounded-xl font-black text-sm uppercase tracking-[0.15em] transition-all shadow-lg flex justify-center items-center gap-2 border-b-4", !date || !selectedSlot || isInitializingPayment || !hasAdult ? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed" : "bg-[#1BAA5A] hover:bg-[#158848] border-[#127a3f] text-white transform active:scale-[0.98]")}>
                {isInitializingPayment ? <Loader2 className="animate-spin"/> : "Continue to Checkout"}
              </button>
            </motion.div>
          )}

          {step === 2 && clientSecret && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe' } }}>
                    <CheckoutForm 
                        totalPrice={totalPrice}
                        onSuccess={handleSuccess}
                        onBack={() => setStep(1)}
                        formData={formData}
                        setFormData={setFormData}
                    />
                </Elements>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}