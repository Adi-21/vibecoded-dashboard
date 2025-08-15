// SellPilotDashboard.tsx
// A modern e-commerce analytics dashboard using React + Tailwind + shadcn/ui + Recharts + TanStack Table + Framer Motion + CountUp + react-simple-maps
// Drop this file into a Next.js app (app router or pages). Requires Tailwind + shadcn setup.

'use client'

import React from 'react'
import { useMemo, useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronLeft, ChevronRight, Bell, Settings, Search, SunMoon, Calendar as CalendarIcon, ShoppingBag, Users, RefreshCw, DollarSign, Map as MapIcon, SortAsc, CheckCircle2, Clock, Menu } from 'lucide-react'
import { format } from 'date-fns'
import { DateRange } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import { motion, AnimatePresence } from 'framer-motion'
import CountUp from 'react-countup'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis, Rectangle } from 'recharts'
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps'

// TanStack Table
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table'

// --- Mock Data ---
const revenueWeekly = [
  { day: 'Mon', value: 8200 },
  { day: 'Tue', value: 10450 },
  { day: 'Wed', value: 9120 },
  { day: 'Thu', value: 12080 },
  { day: 'Fri', value: 15600 },
  { day: 'Sat', value: 13840 },
  { day: 'Sun', value: 18420 }, // highlight
]

const orders = Array.from({ length: 24 }).map((_, i) => {
  const id = 100240 + i
  const statuses = [
    { label: 'Pending', tone: 'pending' as const },
    { label: 'Completed', tone: 'completed' as const },
  ]
  const st = statuses[i % 2]
  const cats = ['Accessories', 'Shoes', 'Bags', 'Watches']
  return {
    id: `SP-${id}`,
    date: new Date(2025, 7, (i % 28) + 1).toISOString(),
    customer: ['Ava Patel', 'Noah Smith', 'Mia Chen', 'Liam Kumar'][i % 4],
    category: cats[i % cats.length],
    status: st,
    items: (i % 5) + 1,
    total: 49 + (i * 7) % 320,
  }
})

const worldMarkers = [
  { name: 'USA', coords: [-97, 38], color: '#6C5CE7', pct: 35 },
  { name: 'UK', coords: [-1.5, 52], color: '#EC4899', pct: 28 },
  { name: 'BD', coords: [90.3563, 23.6849], color: '#22C55E', pct: 24 },
  { name: 'UAE', coords: [54.3773, 24.4539], color: '#9CA3AF', pct: 13 },
]

// --- Utility Components ---
const Pill = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <span className={cn('inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium', className)}>{children}</span>
)

const DeltaChip = ({ delta }: { delta: number }) => {
  const positive = delta >= 0
  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset',
      positive ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-rose-50 text-rose-700 ring-rose-200'
    )}>
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: positive ? '#22C55E' : '#EF4444' }} />
      {positive ? '↑' : '↓'} {Math.abs(delta)}%
    </span>
  )
}

// Skeleton shimmer
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={cn('animate-pulse rounded-xl bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 bg-[length:200%_100%]', className)} />
)

// KPI Card
function KpiCard({ title, value, delta, icon }: { title: string; value: number; delta: number; icon: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return (
    <Card className="rounded-2xl border-[#E9EEF5] shadow-[0_4px_24px_rgba(17,24,39,0.06)]">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-[13px] font-medium text-[#6B7280] tracking-tight">{title}</p>
            <div className="text-[28px] leading-[32px] font-semibold text-[#0F172A] [-tracking-0.5px] tabular-nums">
              {mounted ? <CountUp end={value} duration={1.2} separator="," /> : <Skeleton className="h-9 w-24" />}
            </div>
            <p className="text-xs text-[#6B7280]">Last month</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="rounded-xl bg-[#F3F4F6] p-2 text-[#0F172A]">
              {icon}
            </div>
            <DeltaChip delta={delta} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Revenue Chart Card
function RevenueAnalytics() {
  const [activeIndex, setActiveIndex] = useState(6)

  return (
    <Card className="rounded-2xl border-[#E9EEF5] shadow-[0_4px_24px_rgba(17,24,39,0.06)]">
      <CardHeader className="p-5 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-[18px] leading-7 font-semibold tracking-tight text-[#0F172A]">Revenue Analytics</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="rounded-full text-[#0F172A]">
              This Week <ChevronDown className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-5 pt-0">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueWeekly} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9EEF5" />
              <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <RechartsTooltip cursor={{ fill: 'rgba(108,92,231,0.06)' }} contentStyle={{ borderRadius: 12, borderColor: '#E9EEF5' }} />
              <Bar
                dataKey="value"
                radius={[10, 10, 10, 10]}
                shape={(props: any) => {
                  const { x, y, width, height, index } = props
                  const isActive = index === activeIndex
                  return (
                    <g>
                      <Rectangle
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        radius={[10, 10, 0, 0]}
                        fill={isActive ? '#6C5CE7' : 'url(#stripe)'}
                        onMouseEnter={() => setActiveIndex(index)}
                        className="transition-transform duration-200 origin-bottom hover:scale-y-105"
                      />
                      {isActive && (
                        <foreignObject x={x + width / 2 - 32} y={y - 34} width={64} height={28}>
                          <div className="pointer-events-none select-none rounded-full bg-white px-2 py-1 text-center text-[11px] font-semibold text-[#0F172A] shadow-sm ring-1 ring-[#E9EEF5]">
                            ${props.payload.value.toLocaleString()}
                          </div>
                        </foreignObject>
                      )}
                    </g>
                  )
                }}
              />
              <defs>
                <pattern id="stripe" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
                  <rect width="6" height="6" fill="#EEF2FF" />
                  <rect width="3" height="6" fill="#E9EEF5" />
                </pattern>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

// Growth by Country Card
function GrowthByCountry() {
  return (
    <Card className="rounded-2xl border-[#E9EEF5] shadow-[0_4px_24px_rgba(17,24,39,0.06)]">
      <CardHeader className="p-5 pb-2">
        <CardTitle className="text-[18px] leading-7 font-semibold tracking-tight text-[#0F172A]">Growth by Country</CardTitle>
      </CardHeader>
      <CardContent className="p-5 pt-0">
        <div className="h-64">
          <ComposableMap projectionConfig={{ scale: 140 }}>
            <Geographies geography="https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json">
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography key={geo.rsmKey} geography={geo} style={{
                    default: { fill: '#F6F7FB', stroke: '#E9EEF5', strokeWidth: 0.5 },
                    hover: { fill: '#F3F4F6' },
                    pressed: { fill: '#F3F4F6' },
                  }} />
                ))
              }
            </Geographies>
            {worldMarkers.map((m) => (
              <Marker key={m.name} coordinates={m.coords as any}>
                <circle r={5} fill={m.color} className="drop-shadow" />
              </Marker>
            ))}
          </ComposableMap>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          {worldMarkers.map((m) => (
            <div key={m.name} className="flex items-center gap-2 rounded-xl border border-[#E9EEF5] bg-white px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />
              <span className="text-[#0F172A] font-medium">{m.name}</span>
              <span className="ml-auto tabular-nums text-[#6B7280]">{m.pct}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Recent Orders Table

type Order = typeof orders[number]

const columns: ColumnDef<Order>[] = [
  {
    id: 'select',
    header: () => <input type="checkbox" className="h-4 w-4 rounded border-[#E9EEF5]" />,
    cell: () => <input type="checkbox" className="h-4 w-4 rounded border-[#E9EEF5]" />,
    size: 40,
  },
  { accessorKey: 'id', header: 'Order ID' },
  { accessorKey: 'date', header: 'Date', cell: ({ getValue }) => (
    <span>{format(new Date(getValue<string>()), 'dd MMM, yyyy')}</span>
  ) },
  { accessorKey: 'customer', header: 'Customer' },
  { accessorKey: 'category', header: 'Category' },
  { accessorKey: 'status', header: 'Status', cell: ({ row }) => (
    row.original.status.tone === 'completed' ? (
      <Badge className="rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Completed</Badge>
    ) : (
      <Badge className="rounded-full bg-amber-50 text-amber-700 hover:bg-amber-50">Pending</Badge>
    )
  ) },
  { accessorKey: 'items', header: 'Items' },
  { accessorKey: 'total', header: 'Total', cell: ({ getValue }) => (
    <span className="tabular-nums">${getValue<number>()?.toFixed(2)}</span>
  ) },
]

function RecentOrders() {
  const [sorting, setSorting] = useState<any>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [page, setPage] = useState(0)
  const pageSize = 8

  const filtered = useMemo(() => {
    if (!globalFilter) return orders
    return orders.filter((o) => Object.values(o).join(' ').toLowerCase().includes(globalFilter.toLowerCase()))
  }, [globalFilter])

  const table = useReactTable({
    data: filtered,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const pageCount = Math.ceil(filtered.length / pageSize)
  const pageRows = table.getRowModel().rows.slice(page * pageSize, (page + 1) * pageSize)

  return (
    <Card className="rounded-2xl border-[#E9EEF5] shadow-[0_4px_24px_rgba(17,24,39,0.06)]">
      <CardHeader className="p-5 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-[18px] leading-7 font-semibold tracking-tight text-[#0F172A]">Recent Orders</CardTitle>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Input placeholder="Search orders" value={globalFilter} onChange={(e) => { setGlobalFilter(e.target.value); setPage(0) }} className="h-9 w-56 rounded-full border-[#E9EEF5] bg-white placeholder:text-[#9CA3AF]" />
            </div>
            <Button variant="outline" className="h-9 rounded-full border-[#E9EEF5] text-[#0F172A]"><SortAsc className="mr-1 h-4 w-4"/> Sort by</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-[420px] overflow-auto">
          <table className="w-full border-separate border-spacing-0">
            <thead className="sticky top-0 z-10 bg-white/80 backdrop-blur">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th
                      key={header.id}
                      className={cn('sticky top-0 text-left text-[12px] font-semibold text-[#6B7280] px-5 py-3 border-b border-[#E9EEF5] bg-white')}
                    >
                      {header.isPlaceholder ? null : (
                        <div className={cn('inline-flex items-center gap-1', header.column.getCanSort() && 'cursor-pointer select-none')}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{ asc: '↑', desc: '↓' }[header.column.getIsSorted() as string] ?? null}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {pageRows.map((row, i) => (
                <tr key={row.id} className={cn(i % 2 === 1 && 'bg-[#FAFBFF]')}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-5 py-3 text-[14px] text-[#0F172A] border-b border-[#F1F5F9]">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-5 py-3">
          <p className="text-xs text-[#6B7280]">Page {page + 1} of {pageCount}</p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}><ChevronLeft className="h-4 w-4"/></Button>
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))} disabled={page === pageCount - 1}><ChevronRight className="h-4 w-4"/></Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Topbar Date Range
function DateRangePill() {
  const [date, setDate] = useState<DateRange | undefined>({ from: new Date(2025, 6, 1), to: new Date(2025, 7, 14) })
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="rounded-full border-[#E9EEF5] bg-white/70 backdrop-blur text-[#0F172A]">
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date?.from ? (
            date.to ? (
              <span>
                {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
              </span>
            ) : (
              <span>{format(date.from, "LLL dd, y")}</span>
            )
          ) : (
            <span>Pick a date</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <Calendar initialFocus mode="range" defaultMonth={date?.from} selected={date} onSelect={setDate} numberOfMonths={2} />
      </PopoverContent>
    </Popover>
  )
}

// Sidebar Nav Item
function NavItem({ icon: Icon, label, active, badge }: { icon: any; label: string; active?: boolean; badge?: number }) {
  return (
    <button className={cn('group flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-all',
      active ? 'bg-[#0B0D12] text-white shadow-sm' : 'text-[#0F172A] hover:bg-[#EEF2FF]')}
    >
      <span className="flex items-center gap-2">
        <Icon className={cn('h-4 w-4', active ? 'text-white' : 'text-[#0F172A]')} />
        <span className="font-medium">{label}</span>
      </span>
      {badge !== undefined && (
        <span className="rounded-full bg-[#6C5CE7] px-2 py-0.5 text-[10px] font-semibold text-white">{badge}</span>
      )}
    </button>
  )
}

// Main Dashboard Component
export default function SellPilotDashboard() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const kpis = [
    { title: 'Total Sales', value: 12840, delta: 12, icon: <ShoppingBag className="h-4 w-4" /> },
    { title: 'New Customer', value: 642, delta: 8, icon: <Users className="h-4 w-4" /> },
    { title: 'Return Products', value: 124, delta: -3, icon: <RefreshCw className="h-4 w-4" /> },
    { title: 'Total Revenue', value: 284120, delta: 16, icon: <DollarSign className="h-4 w-4" /> },
  ]

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-[#F6F7FB] text-[#0F172A]">
        {/* Top Toolbar */}
        <div className="sticky top-0 z-40 border-b border-[#E9EEF5] bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
          <div className="mx-auto max-w-[1400px] px-6">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="rounded-full md:hidden"><Menu className="h-5 w-5"/></Button>
                <div className="relative w-72">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                  <Input className="h-10 w-full rounded-full border-[#E9EEF5] bg-white pl-10 placeholder:text-[#9CA3AF]" placeholder="Search product" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <DateRangePill />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full"><SunMoon className="h-5 w-5"/></Button>
                  </TooltipTrigger>
                  <TooltipContent>Toggle theme</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full"><Bell className="h-5 w-5"/></Button>
                  </TooltipTrigger>
                  <TooltipContent>Notifications</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full"><Settings className="h-5 w-5"/></Button>
                  </TooltipTrigger>
                  <TooltipContent>Settings</TooltipContent>
                </Tooltip>
                <div className="ml-2 flex items-center gap-2">
                  <Avatar className="h-9 w-9 ring-2 ring-white">
                    <AvatarImage src="https://i.pravatar.cc/100?img=13" />
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-6">
          {/* Sidebar */}
          <aside className="col-span-3 hidden h-[calc(100vh-88px)] rounded-2xl border border-[#E9EEF5] bg-white p-4 shadow-[0_4px_24px_rgba(17,24,39,0.06)] lg:col-span-2 xl:col-span-2 md:block">
            <div className="mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Menu</div>
            <nav className="space-y-1">
              <NavItem icon={ShoppingBag} label="Dashboard" active />
              <NavItem icon={Users} label="Customers" badge={3} />
              <NavItem icon={MapIcon} label="Geo Insights" />
            </nav>
            <div className="mt-6 mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Products</div>
            <nav className="space-y-1">
              <NavItem icon={ShoppingBag} label="All Products" />
              <NavItem icon={ShoppingBag} label="Categories" />
            </nav>
            <div className="mt-6 mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-[#6B7280]">General</div>
            <nav className="space-y-1">
              <NavItem icon={Settings} label="Settings" />
            </nav>
          </aside>

          {/* Main Content */}
          <main className="col-span-12 lg:col-span-10 xl:col-span-10">
            {/* KPI Row */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
              }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
            >
              {kpis.map((k) => (
                <motion.div key={k.title} variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } }}>
                  <KpiCard title={k.title} value={k.value} delta={k.delta} icon={k.icon} />
                </motion.div>
              ))}
            </motion.div>

            {/* Analytics Row */}
            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <RevenueAnalytics />
              </div>
              <div className="xl:col-span-1">
                <GrowthByCountry />
              </div>
            </div>

            {/* Recent Orders */}
            <div className="mt-6">
              <RecentOrders />
            </div>
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}

// --- Notes ---
// • Colors match brand: bg #F6F7FB, borders #E9EEF5, text #0F172A, muted #6B7280, primary #6C5CE7
// • Micro-interactions: hover elevation on bars, staggered fade-in for KPI cards, count-up numerals, floating value pill on active bar.
// • Table: sticky header, zebra rows, pagination, search filter, sortable headers with indicators.
// • Map: simple dots for countries + legend chips.
// • Topbar: glass/blur effect, pill date-range picker, icon tooltips.
// • Accessibility: visible focus via shadcn defaults; tabular numbers.
// • Typography: Inter/Geist assumed via Tailwind config; tighten tracking on big numbers.
// • To wire real data, replace mock arrays and connect to your API.
