"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import { 
  Loader2, LogOut, Search, Calendar, User, ChevronDown, 
  LayoutDashboard, ShoppingBag, Clock, Lock, Unlock, 
  TrendingUp, Users, DollarSign, Ban, CheckCircle2 
} from "lucide-react";
import { format, parseISO } from "date-fns";

// --- TYPES ---
type TimeSlot = {
  id: number;
  time: string;
  is_active: boolean; // Global switch
  display_order: number;
};

type Order = {
  id: number;
  created_at: string;
  order_id: string;
  product_name: string;
  customer_name: string;
  email: string;
  total_price: number;
  date: string;
  time: string;
  tickets: any;
};

const PRODUCTS = [
    "Louvre Museum Priority",
    "Disneyland Paris 1 Day",
    "Eiffel Tower Summit",
    "Versailles Palace"
];

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Login State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard Data
  const [activeTab, setActiveTab] = useState<"dashboard" | "orders" | "availability">("dashboard");
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Availability Management
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [blockedSlots, setBlockedSlots] = useState<string[]>([]);
  const [isLoadingBlocks, setIsLoadingBlocks] = useState(false);
  const [isBlockingDay, setIsBlockingDay] = useState(false);

  // --- AUTH CHECK ---
  useEffect(() => {
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
        fetchData();
      }
      setLoading(false);
    }
    checkUser();
  }, []);

  // --- FETCH DATA ---
  async function fetchData() {
    // 1. Active Slots (Global)
    const { data: slotsData } = await supabase
      .from("time_slots")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (slotsData) setSlots(slotsData);

    // 2. Orders
    const { data: ordersData } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (ordersData) setOrders(ordersData);
  }

  // --- FETCH BLOCKED SLOTS FOR SELECTED DATE ---
  useEffect(() => {
     if(!user) return;
     fetchBlockedSlots();
  }, [selectedProduct, selectedDate, user]);

  async function fetchBlockedSlots() {
      setIsLoadingBlocks(true);
      const { data } = await supabase
        .from("blocked_slots")
        .select("time")
        .eq("product_name", selectedProduct)
        .eq("date", selectedDate);
      
      if (data) {
          setBlockedSlots(data.map(d => d.time));
      }
      setIsLoadingBlocks(false);
  }

  // --- LOGIN HANDLER ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setLoginError("Invalid email or password.");
    } else {
      setUser(data.user);
      fetchData();
    }
    setIsLoggingIn(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // --- SINGLE SLOT TOGGLE ---
  const toggleSlotBlock = async (time: string, isCurrentlyBlocked: boolean) => {
      if (isCurrentlyBlocked) {
          // UNBLOCK
          setBlockedSlots(prev => prev.filter(t => t !== time));
          await supabase.from("blocked_slots").delete()
            .eq("product_name", selectedProduct).eq("date", selectedDate).eq("time", time);
      } else {
          // BLOCK
          setBlockedSlots(prev => [...prev, time]);
          await supabase.from("blocked_slots").insert([{
                product_name: selectedProduct, date: selectedDate, time: time
            }]);
      }
  };

  // --- FULL DAY TOGGLE (NEW FEATURE) ---
  const toggleFullDay = async () => {
      setIsBlockingDay(true);
      const allTimes = slots.map(s => s.time);
      const isDayFullyBlocked = allTimes.every(t => blockedSlots.includes(t));

      if (isDayFullyBlocked) {
          // OPEN THE DAY (Delete all blocks)
          setBlockedSlots([]);
          await supabase.from("blocked_slots").delete()
            .eq("product_name", selectedProduct).eq("date", selectedDate);
      } else {
          // CLOSE THE DAY (Insert all blocks)
          setBlockedSlots(allTimes);
          // Delete existing first to avoid duplicates/errors
          await supabase.from("blocked_slots").delete()
            .eq("product_name", selectedProduct).eq("date", selectedDate);
          
          // Insert all
          const records = allTimes.map(time => ({
              product_name: selectedProduct,
              date: selectedDate,
              time: time
          }));
          await supabase.from("blocked_slots").insert(records);
      }
      setIsBlockingDay(false);
  };


  // --- STATS CALCULATION ---
  const totalRevenue = orders.reduce((acc, curr) => acc + curr.total_price, 0);
  const todayRevenue = orders
    .filter(o => o.created_at.startsWith(new Date().toISOString().split('T')[0]))
    .reduce((acc, curr) => acc + curr.total_price, 0);

  // --- RENDER ---

  if (loading) return <div className="flex items-center justify-center h-screen bg-gray-50"><Loader2 className="animate-spin text-indigo-600"/></div>;

  // ================= LOGIN PAGE (CLEAN DESIGN) =================
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
        <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
           <div className="flex justify-center mb-8">
               <div className="bg-[#003399] text-white font-serif font-bold px-4 py-2 rounded-lg text-2xl tracking-wide shadow-lg">
                   ATP
               </div>
           </div>
           
           <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">Admin Portal</h2>
           <p className="text-center text-gray-500 mb-8 text-sm">Please sign in to manage bookings.</p>

           <form onSubmit={handleLogin} className="space-y-5">
              <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#003399] focus:border-transparent outline-none transition font-medium text-gray-900" 
                    placeholder="name@company.com" required />
              </div>
              <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#003399] focus:border-transparent outline-none transition font-medium text-gray-900" 
                    placeholder="••••••••" required />
              </div>

              {loginError && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg font-medium text-center">{loginError}</div>}

              <button type="submit" disabled={isLoggingIn} className="w-full bg-[#003399] hover:bg-[#002a80] text-white font-bold py-3.5 rounded-xl transition shadow-md flex justify-center items-center gap-2">
                 {isLoggingIn ? <Loader2 className="animate-spin" size={20}/> : "Sign In"}
              </button>
           </form>
        </div>
      </div>
    );
  }

  // ================= MAIN DASHBOARD =================
  const filteredOrders = orders.filter(order => 
     order.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     order.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     order.order_id?.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-900 flex">
        
        {/* SIDEBAR */}
        <aside className="w-64 bg-white border-r border-gray-200 fixed h-full hidden lg:flex flex-col z-20">
            <div className="h-20 flex items-center px-8 border-b border-gray-100">
                <span className="text-2xl font-serif font-black text-[#003399]">ATP Admin</span>
            </div>
            
            <nav className="flex-1 px-4 py-6 space-y-1">
                <button onClick={() => setActiveTab("dashboard")} className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition ${activeTab === "dashboard" ? "bg-blue-50 text-[#003399]" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}`}>
                    <LayoutDashboard size={20} /> Dashboard
                </button>
                <button onClick={() => setActiveTab("orders")} className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition ${activeTab === "orders" ? "bg-blue-50 text-[#003399]" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}`}>
                    <ShoppingBag size={20} /> Orders
                </button>
                <button onClick={() => setActiveTab("availability")} className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition ${activeTab === "availability" ? "bg-blue-50 text-[#003399]" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}`}>
                    <Clock size={20} /> Availability
                </button>
            </nav>

            <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3 px-4 py-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                        {user.email?.charAt(0).toUpperCase()}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-bold text-gray-900 truncate">Admin</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                </div>
                <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 text-sm font-bold text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition">
                    <LogOut size={16} /> Sign Out
                </button>
            </div>
        </aside>

        {/* MAIN CONTENT Area */}
        <main className="flex-1 lg:ml-64 p-4 lg:p-8 overflow-y-auto">
            
            {/* --- DASHBOARD TAB --- */}
            {activeTab === "dashboard" && (
                <div className="space-y-8 animate-in fade-in">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900">Dashboard Overview</h1>
                        <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Stat Card 1 */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between">
                            <div>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Total Revenue</p>
                                <h3 className="text-3xl font-black text-gray-900 mt-2">€{totalRevenue.toLocaleString()}</h3>
                            </div>
                            <div className="p-3 bg-green-50 text-green-600 rounded-xl"><DollarSign size={24}/></div>
                        </div>
                        {/* Stat Card 2 */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between">
                            <div>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Total Orders</p>
                                <h3 className="text-3xl font-black text-gray-900 mt-2">{orders.length}</h3>
                            </div>
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><ShoppingBag size={24}/></div>
                        </div>
                         {/* Stat Card 3 */}
                         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between">
                            <div>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Today's Revenue</p>
                                <h3 className="text-3xl font-black text-gray-900 mt-2">€{todayRevenue.toLocaleString()}</h3>
                            </div>
                            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl"><TrendingUp size={24}/></div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- ORDERS TAB --- */}
            {activeTab === "orders" && (
                <div className="space-y-6 animate-in fade-in">
                     <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-black text-gray-900">Orders</h1>
                            <p className="text-gray-500 mt-1">Manage and view all customer bookings.</p>
                        </div>
                        <div className="relative w-full md:w-auto">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18}/>
                            <input type="text" placeholder="Search orders..." className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-[#003399] focus:ring-1 focus:ring-[#003399] outline-none w-full md:w-80 font-medium shadow-sm transition" 
                                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-gray-50/50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Order ID</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Product & Date</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Tickets</th>
                                        <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {filteredOrders.map((order) => (
                                        <tr key={order.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="font-mono font-bold text-indigo-600 text-sm">#{order.order_id}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs mr-3">
                                                        {order.customer_name?.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-900">{order.customer_name}</div>
                                                        <div className="text-xs text-gray-500">{order.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-md inline-block mb-1">
                                                    {order.product_name}
                                                </div>
                                                <div className="text-sm font-bold text-gray-900">
                                                    {order.date ? format(parseISO(order.date), "MMM d, yyyy") : "-"}
                                                </div>
                                                <div className="text-xs text-indigo-600 font-bold">{order.time}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-600">
                                                    {order.tickets?.adult > 0 && <span>{order.tickets.adult} Adult</span>}
                                                    {order.tickets?.children > 0 && <span>, {order.tickets.children} Child</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right font-black text-gray-900">
                                                €{order.total_price}
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredOrders.length === 0 && (
                                        <tr><td colSpan={5} className="text-center py-12 text-gray-400 text-sm">No orders found.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* --- AVAILABILITY TAB --- */}
            {activeTab === "availability" && (
                <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900">Availability</h1>
                        <p className="text-gray-500 mt-1">Open or close specific time slots or entire days.</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                        
                        {/* CONTROL BAR */}
                        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex flex-col md:flex-row gap-6">
                             <div className="flex-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Product</label>
                                <div className="relative">
                                    <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)}
                                        className="w-full appearance-none bg-white border border-gray-200 text-gray-900 font-bold py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399] transition cursor-pointer shadow-sm">
                                        {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16}/>
                                </div>
                             </div>

                             <div className="flex-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Date</label>
                                <div className="relative">
                                    <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                                        className="w-full bg-white border border-gray-200 text-gray-900 font-bold py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003399] transition cursor-pointer shadow-sm" />
                                </div>
                             </div>
                        </div>

                        {/* DAY STATUS & ACTIONS */}
                        <div className="px-6 py-4 bg-white border-b border-gray-100 flex justify-between items-center">
                             <div className="flex items-center gap-2">
                                <Calendar size={18} className="text-[#003399]"/>
                                <span className="text-sm font-medium text-gray-600">
                                    Status for <span className="font-bold text-gray-900">{selectedDate}</span>
                                </span>
                             </div>

                             {/* BLOCK FULL DAY BUTTON */}
                             <button 
                                onClick={toggleFullDay}
                                disabled={isBlockingDay || isLoadingBlocks}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wide transition shadow-sm ${
                                    slots.every(s => blockedSlots.includes(s.time)) 
                                    ? "bg-green-100 text-green-700 hover:bg-green-200" 
                                    : "bg-red-100 text-red-700 hover:bg-red-200"
                                }`}
                             >
                                {isBlockingDay ? <Loader2 className="animate-spin" size={14}/> : (
                                    slots.every(s => blockedSlots.includes(s.time)) 
                                    ? <><Unlock size={14}/> Open Full Day</> 
                                    : <><Ban size={14}/> Close Full Day</>
                                )}
                             </button>
                        </div>

                        {/* SLOTS GRID */}
                        <div className="p-6">
                            {isLoadingBlocks ? (
                                <div className="py-12 text-center text-gray-400"><Loader2 className="animate-spin mx-auto mb-2"/>Loading schedule...</div>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {slots.map((slot) => {
                                        const isBlocked = blockedSlots.includes(slot.time);
                                        return (
                                            <button 
                                                key={slot.id} 
                                                onClick={() => toggleSlotBlock(slot.time, isBlocked)}
                                                className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-2 ${
                                                    isBlocked 
                                                    ? "bg-red-50 border-red-100 hover:border-red-200 opacity-60" 
                                                    : "bg-white border-gray-100 hover:border-[#003399] shadow-sm hover:shadow-md"
                                                }`}
                                            >
                                                <span className={`text-lg font-black ${isBlocked ? "text-red-400 line-through" : "text-gray-900"}`}>
                                                    {slot.time}
                                                </span>
                                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                                    isBlocked ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                                                }`}>
                                                    {isBlocked ? "Closed" : "Open"}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

        </main>
    </div>
  );
}