"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  Package,
  ShoppingBag,
  Clock,
  AlertTriangle,
  CheckCircle,
  Truck,
  DollarSign,
  Filter,
  MessageCircle,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { PRODUCTS } from "@/data/products";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<"orders" | "products" | "inventory" | "inquiries">("orders");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>("ALL");
  const [inquiries, setInquiries] = useState<any[]>([]);

  const [orders, setOrders] = useState([
    {
      id: "PH-948102",
      customer: "Sonita Nik",
      phone: "+91 98301 88472",
      items: "2x Gooey Classic Melt Cookie, 1x Thecha Veg Cheese Sandwich, 1x Cold Coffee",
      total: 250,
      status: "PREPARING",
      type: "DELIVERY",
      address: "Tower 4, Uniworld City, Newtown",
      time: "10 mins ago",
    },
    {
      id: "PH-948101",
      customer: "Poulomi Banerjee",
      phone: "+91 98740 19284",
      items: "1x Vanilla Cloud Tres Leches, 2x Fudgy Brownie",
      total: 250,
      status: "READY_FOR_PICKUP",
      type: "PICKUP",
      address: "Shop 148, NKDA Market",
      time: "25 mins ago",
    },
    {
      id: "PH-948098",
      customer: "Anirban Sen",
      phone: "+91 91234 56789",
      items: "1x Box of 4 Medium Cookies, 1x Blueberry Cheesecake",
      total: 235,
      status: "OUT_FOR_DELIVERY",
      type: "DELIVERY",
      address: "Action Area 1, Near Axis Mall, Newtown",
      time: "42 mins ago",
    },
    {
      id: "PH-948095",
      customer: "Sreya Datta",
      phone: "+91 90512 34567",
      items: "1x Tres Cookie Cream Cup, 1x Hot Chocolate",
      total: 149,
      status: "COMPLETED",
      type: "DELIVERY",
      address: "Rosedale Garden, Newtown",
      time: "1 hour ago",
    },
  ]);

  // Load client-placed orders and inquiries from browser storage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedOrders = JSON.parse(localStorage.getItem("pookie_all_orders") || "[]");
        if (storedOrders.length > 0) {
          // Merge with deduplication by ID
          setOrders((prev) => {
            const existingIds = new Set(prev.map((o) => o.id));
            const newOnes = storedOrders.filter((o: any) => !existingIds.has(o.id));
            return [...newOnes, ...prev];
          });
        }

        const storedInquiries = JSON.parse(localStorage.getItem("pookie_inquiries") || "[]");
        setInquiries(storedInquiries);
      } catch (err) {
        console.error("Error reading admin local data", err);
      }
    }
  }, []);

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(
      orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const filteredOrders = orders.filter((o) =>
    selectedStatusFilter === "ALL" ? true : o.status === selectedStatusFilter
  );

  return (
    <div className="py-8 sm:py-12 bg-[#FFF8E9]/40 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#633B29]/15">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#DDA18A]">
              Bakery Management System
            </span>
            <h1
              className="text-2xl sm:text-3xl font-bold text-[#633B29] font-serif"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              The Pookie Haus Admin
            </h1>
            <p className="text-xs text-[#633B29]/70 mt-1">
              Shop 148, NKDA Market, Newtown, Kolkata • Kitchen Operations
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
              <span>Kitchen Live: Accepting Orders</span>
            </span>
          </div>
        </div>

        {/* 4 KPI Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#633B29]/10 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#633B29]/70">
              <span>Today&apos;s Revenue</span>
              <DollarSign className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-black text-[#633B29]">₹14,850</p>
            <p className="text-[11px] text-emerald-700 font-semibold">+18% from yesterday</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#633B29]/10 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#633B29]/70">
              <span>Active Orders</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-2xl font-black text-[#633B29]">3 Orders</p>
            <p className="text-[11px] text-amber-700 font-semibold">1 preparing, 1 ready, 1 dispatch</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#633B29]/10 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#633B29]/70">
              <span>Bestselling Item</span>
              <TrendingUp className="w-4 h-4 text-[#F2D46F]" />
            </div>
            <p className="text-lg font-black text-[#633B29] truncate">Gooey Melt Cookie</p>
            <p className="text-[11px] text-[#633B29]/70">48 units baked today</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#633B29]/10 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#633B29]/70">
              <span>Low Stock Alert</span>
              <AlertTriangle className="w-4 h-4 text-rose-500" />
            </div>
            <p className="text-2xl font-black text-[#633B29]">1 Item</p>
            <p className="text-[11px] text-rose-600 font-semibold">Blueberry compote running low</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-[#633B29]/15 pb-2">
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "orders"
                ? "bg-[#633B29] text-[#FFF8E9]"
                : "bg-white text-[#633B29] hover:bg-[#F2D46F]/30"
            }`}
          >
            Live Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "products"
                ? "bg-[#633B29] text-[#FFF8E9]"
                : "bg-white text-[#633B29] hover:bg-[#F2D46F]/30"
            }`}
          >
            Product Catalogue ({PRODUCTS.length})
          </button>
          <button
            onClick={() => setActiveTab("inventory")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "inventory"
                ? "bg-[#633B29] text-[#FFF8E9]"
                : "bg-white text-[#633B29] hover:bg-[#F2D46F]/30"
            }`}
          >
            Raw Materials & Batches
          </button>
          <button
            onClick={() => setActiveTab("inquiries")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "inquiries"
                ? "bg-[#633B29] text-[#FFF8E9]"
                : "bg-white text-[#633B29] hover:bg-[#F2D46F]/30"
            }`}
          >
            Customer Inquiries ({inquiries.length})
          </button>
        </div>

        {/* Orders Tab Content */}
        {activeTab === "orders" && (
          <div className="bg-white rounded-3xl p-6 border border-[#633B29]/10 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-serif font-bold text-lg text-[#633B29]">Kitchen Order Flow</h3>
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-[#633B29]" />
                <select
                  value={selectedStatusFilter}
                  onChange={(e) => setSelectedStatusFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-[#633B29]/15 text-xs font-bold text-[#633B29]"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PREPARING">Preparing</option>
                  <option value="READY_FOR_PICKUP">Ready for Pickup</option>
                  <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#633B29]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-[#633B29]">{order.id}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#F2D46F]/50 text-[#633B29] font-bold">
                        {order.type}
                      </span>
                      <span className="text-xs text-[#633B29]/60">{order.time}</span>
                    </div>
                    <p className="font-serif font-bold text-sm text-[#633B29]">
                      {order.customer} • <span className="font-sans text-xs">{order.phone}</span>
                    </p>
                    <p className="text-xs text-[#633B29]/80 font-medium">{order.items}</p>
                    <p className="text-[11px] text-[#633B29]/60">{order.address}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-black text-sm text-[#633B29]">
                      {formatPrice(order.total)}
                    </span>

                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-xl border focus:outline-none cursor-pointer ${
                        order.status === "PREPARING"
                          ? "bg-amber-50 text-amber-800 border-amber-300"
                          : order.status === "READY_FOR_PICKUP"
                          ? "bg-purple-50 text-purple-800 border-purple-300"
                          : order.status === "OUT_FOR_DELIVERY"
                          ? "bg-blue-50 text-blue-800 border-blue-300"
                          : "bg-emerald-50 text-emerald-800 border-emerald-300"
                      }`}
                    >
                      <option value="PREPARING">Baking / Preparing</option>
                      <option value="READY_FOR_PICKUP">Ready for Pickup</option>
                      <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                      <option value="COMPLETED">Delivered / Completed</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Product Catalogue Tab Content */}
        {activeTab === "products" && (
          <div className="bg-white rounded-3xl p-6 border border-[#633B29]/10 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-lg text-[#633B29]">Product Items</h3>
              <span className="text-xs text-[#633B29]/70">Real menu items from chalkboard</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#633B29]">
                <thead className="bg-[#FFF8E9] border-b border-[#633B29]/15 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Product Name</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Diet</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#633B29]/10">
                  {PRODUCTS.map((prod) => (
                    <tr key={prod.id} className="hover:bg-[#FFF8E9]/30">
                      <td className="p-3 font-bold font-serif">{prod.name}</td>
                      <td className="p-3">{prod.categoryName}</td>
                      <td className="p-3 font-bold">{formatPrice(prod.price)}</td>
                      <td className="p-3">
                        <span className="text-emerald-700 font-semibold">100% Eggless</span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Available Daily
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Inventory Tab Content */}
        {activeTab === "inventory" && (
          <div className="bg-white rounded-3xl p-6 border border-[#633B29]/10 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-[#633B29]">
              Kitchen Raw Materials & Stock Tracker
            </h3>
            <p className="text-xs text-[#633B29]/70">
              Ensures ovens are stocked before daily afternoon and evening baking batches.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#633B29]/15">
                <p className="text-xs font-bold text-[#633B29]">Amul Dairy Butter</p>
                <p className="text-lg font-black text-[#633B29] mt-1">12.5 kg</p>
                <p className="text-[10px] text-emerald-700 font-semibold">Sufficient for 150 cookies</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#633B29]/15">
                <p className="text-xs font-bold text-[#633B29]">Belgian Dark Cocoa (55%)</p>
                <p className="text-lg font-black text-[#633B29] mt-1">8.0 kg</p>
                <p className="text-[10px] text-emerald-700 font-semibold">Sufficient for 200 brownies</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#633B29]/15">
                <p className="text-xs font-bold text-[#633B29]">Wild Blueberry Compote</p>
                <p className="text-lg font-black text-rose-600 mt-1">1.2 kg</p>
                <p className="text-[10px] text-rose-600 font-bold">⚠️ Re-order needed today</p>
              </div>
            </div>
          </div>
        )}

        {/* Customer Inquiries Tab Content */}
        {activeTab === "inquiries" && (
          <div className="bg-white rounded-3xl p-6 border border-[#633B29]/10 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-lg text-[#633B29]">
                  Customer Inquiries & Party Catering Requests
                </h3>
                <p className="text-xs text-[#633B29]/70">
                  Messages submitted through the /contact page form.
                </p>
              </div>
              {inquiries.length > 0 && (
                <button
                  onClick={() => {
                    localStorage.removeItem("pookie_inquiries");
                    setInquiries([]);
                  }}
                  className="text-xs text-rose-600 hover:underline font-bold"
                >
                  Clear Inquiries
                </button>
              )}
            </div>

            {inquiries.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#633B29]/60 bg-[#FFF8E9]/50 rounded-2xl border border-dashed border-[#633B29]/20">
                <p className="font-bold text-sm text-[#633B29]">No new inquiries right now</p>
                <p className="mt-1">When customers submit the form on /contact, their message will appear here in real time.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {inquiries.map((inq, idx) => (
                  <div
                    key={inq.id || idx}
                    className="p-5 rounded-2xl bg-[#FFF8E9]/40 border border-[#633B29]/15 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#633B29] text-sm">{inq.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F2D46F] text-[#633B29] font-bold">
                          {inq.id || "INQUIRY"}
                        </span>
                        {inq.createdAt && (
                          <span className="text-[10px] text-[#633B29]/60">
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#633B29]/75 font-mono">
                        Phone: {inq.phone} {inq.email ? `• Email: ${inq.email}` : ""}
                      </p>
                      <p className="text-xs text-[#633B29] bg-white p-3 rounded-xl border border-[#633B29]/10 mt-2">
                        &quot;{inq.message}&quot;
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        `Hi ${inq.name}! Thank you for contacting The Pookie Haus. Regarding your message: "${inq.message}"`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#20bd5a] transition-all shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
                      <span>Reply on WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

