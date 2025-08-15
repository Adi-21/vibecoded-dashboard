"use client";

import React from "react";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  Wallet,
  BarChart3,
  Settings,
  User,
  ChevronRight,
  Menu,
  Bell,
  ChevronDown,
  ArrowDownRight,
  ArrowUpRight,
  ArrowLeftRight,
  Plus,
  CreditCard,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ReTooltip,
  ResponsiveContainer,
} from "recharts";

// ---- Single-file High-End Crypto Wallet App ----
// - Mobile-first, collapsible navigation (Sheet on mobile, collapsible rail on desktop)
// - Ultra-clean, luxury look per brief
// - Palette: Primary #4F5D61; Secondary #99B3B6 (light blue), #FF6E35 (orange)
// - Typography: Inter/Geist, regular weight, -0.05em letter spacing
// - shadcn/ui components only; charts via Recharts

const PALETTE = {
  primary: "#4F5D61",
  blue: "#99B3B6",
  orange: "#FF6E35",
  ink: "#0F1416",
  soft: "#F7FAFA",
};

const NAV_ITEMS = [
  { key: "home", label: "Home", icon: Home },
  { key: "portfolio", label: "Portfolio", icon: BarChart3 },
  { key: "trade", label: "Buy/Sell", icon: ArrowLeftRight },
  { key: "profile", label: "Profile", icon: User },
  { key: "settings", label: "Settings", icon: Settings },
] as const;

const sampleHistory = [
  { time: "09:12", action: "Buy", asset: "ETH", amount: "+1.25", value: "+$4,082" },
  { time: "08:15", action: "Swap", asset: "USDC→SOL", amount: "-$1,000", value: "+2.75 SOL" },
  { time: "Yesterday", action: "Stake", asset: "SOL", amount: "+25", value: "Locked" },
];

const chartData = Array.from({ length: 30 }).map((_, i) => ({
  day: i + 1,
  value: 900 + (i * 12) + Math.sin(i / 2) * 40 + (i % 5 === 0 ? 60 : 0),
}));

const assets = [
  { sym: "BTC", name: "Bitcoin", pct: 46, value: 128_400, change: +2.4 },
  { sym: "ETH", name: "Ethereum", pct: 31, value: 86_230, change: +1.1 },
  { sym: "SOL", name: "Solana", pct: 15, value: 41_980, change: -0.7 },
  { sym: "USDC", name: "USD Coin", pct: 8, value: 21_300, change: 0.0 },
];

function useLetterSpacing() {
  // -0.05em per spec; Tailwind's tracking utilities don't include exact -0.05em globally
  return { letterSpacing: "-0.05em" } as React.CSSProperties;
}

function BrandWordmark() {
  const ls = useLetterSpacing();
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="h-6 w-6 rounded-2xl" style={{ background: `linear-gradient(135deg, ${PALETTE.primary}, ${PALETTE.blue})` }} />
      <span className="text-xl" style={ls}>
        <span className="font-normal text-[#4F5D61]">Aurelian</span>
      </span>
    </div>
  );
}

function HealthScore() {
  const score = 86; // example composite health score
  const status = score > 85 ? "Excellent" : score > 70 ? "Strong" : "Fair";
  return (
    <Card className="border-0 shadow-sm bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>Account Health</CardTitle>
        <CardDescription className="text-xs text-[#99B3B6]">Risk, diversification, and on-chain hygiene</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="w-28">
            <Progress value={score} className="h-2.5 bg-[#E8F0F1]" />
            <div className="mt-2 text-xs text-[#4F5D61]" style={useLetterSpacing()}>
              Score: <span className="font-medium">{score}</span>/100
            </div>
          </div>
          <div className="text-right">
            <Badge className="rounded-full bg-[#4F5D61] text-white">{status}</Badge>
            <div className="mt-1 text-xs text-[#99B3B6]">2 alerts resolved · 1 suggestion</div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#F7FAFA] p-3">
            <div className="text-[#99B3B6]">Security</div>
            <div className="mt-1 font-medium text-[#4F5D61]" style={useLetterSpacing()}>MFA, Biometrics</div>
          </div>
          <div className="rounded-xl bg-[#F7FAFA] p-3">
            <div className="text-[#99B3B6]">Diversification</div>
            <div className="mt-1 font-medium text-[#4F5D61]" style={useLetterSpacing()}>4 assets</div>
          </div>
          <div className="rounded-xl bg-[#F7FAFA] p-3">
            <div className="text-[#99B3B6]">Hygiene</div>
            <div className="mt-1 font-medium text-[#4F5D61]" style={useLetterSpacing()}>0 risky approvals</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function PortfolioSummary() {
  const total = assets.reduce((a, b) => a + b.value, 0);
  const dayChange = +1.7;
  return (
    <Card className="border-0 shadow-sm bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>Portfolio</CardTitle>
        <CardDescription className="text-xs text-[#99B3B6]">Overview · last 30 days</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end justify-between gap-3 flex-wrap">
          <div>
            <div className="text-3xl font-normal text-[#4F5D61]" style={useLetterSpacing()}>${total.toLocaleString()}</div>
            <div className="mt-1 flex items-center gap-1 text-xs">
              {dayChange >= 0 ? (
                <ArrowUpRight className="h-4 w-4 text-[#4F5D61]" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-[#FF6E35]" />
              )}
              <span className={dayChange >= 0 ? "text-[#4F5D61]" : "text-[#FF6E35]"}>{dayChange}% today</span>
            </div>
          </div>
          <div className="w-full h-28 md:w-2/3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 6, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={PALETTE.blue} stopOpacity={0.65} />
                    <stop offset="100%" stopColor={PALETTE.blue} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#EEF4F5" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: PALETTE.primary, fontSize: 10 }} />
                <YAxis hide domain={[800, 1400]} />
                <ReTooltip cursor={{ stroke: PALETTE.blue }} contentStyle={{ borderRadius: 12, border: "1px solid #E6EFF0", fontFamily: "Inter, Geist, system-ui" }} />
                <Area type="monotone" dataKey="value" stroke={PALETTE.primary} strokeWidth={1.5} fill="url(#gradA)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <Separator className="my-4" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {assets.map((a) => (
            <div key={a.sym} className="rounded-xl bg-[#F7FAFA] p-3">
              <div className="flex items-center justify-between">
                <div className="text-xs text-[#99B3B6]">{a.name}</div>
                <Badge variant="outline" className="border-0 bg-white text-[#4F5D61]">{a.pct}%</Badge>
              </div>
              <div className="mt-1 text-sm font-medium text-[#4F5D61]" style={useLetterSpacing()}>${a.value.toLocaleString()}</div>
              <div className={`text-xs ${a.change >= 0 ? "text-[#4F5D61]" : "text-[#FF6E35]"}`}>{a.change >= 0 ? "+" : ""}{a.change}%</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ActionRow() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <Button className="h-12 rounded-2xl bg-[#4F5D61] text-white hover:opacity-90"><Plus className="mr-2 h-4 w-4" />Deposit</Button>
      <Button variant="outline" className="h-12 rounded-2xl border-[#E1EBEC] text-[#4F5D61] hover:bg-[#F3F7F8]"><ArrowLeftRight className="mr-2 h-4 w-4" />Swap</Button>
      <Button variant="outline" className="h-12 rounded-2xl border-[#E1EBEC] text-[#4F5D61] hover:bg-[#F3F7F8]"><CreditCard className="mr-2 h-4 w-4" />Buy</Button>
    </div>
  );
}

function HomePage() {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <PortfolioSummary />
        <HealthScore />
      </div>
      <ActionRow />
      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>Activity</CardTitle>
          <CardDescription className="text-xs text-[#99B3B6]">Latest transactions</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="divide-y divide-[#EEF4F5]">
            {sampleHistory.map((row, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-2xl bg-[#F7FAFA] grid place-items-center">
                    {row.action === "Buy" ? <ArrowUpRight className="h-4 w-4 text-[#4F5D61]" /> : row.action === "Swap" ? <ArrowLeftRight className="h-4 w-4 text-[#4F5D61]" /> : <ShieldCheck className="h-4 w-4 text-[#4F5D61]" />}
                  </div>
                  <div>
                    <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>{row.action} {row.asset}</div>
                    <div className="text-xs text-[#99B3B6]">{row.time}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>{row.amount}</div>
                  <div className="text-xs text-[#99B3B6]">{row.value}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PortfolioPage() {
  return (
    <div className="grid gap-4">
      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>Allocation</CardTitle>
          <CardDescription className="text-xs text-[#99B3B6]">Holdings breakdown</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 grid gap-3 md:grid-cols-2">
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={assets.map((a, i) => ({ day: i + 1, value: a.value }))}>
                <defs>
                  <linearGradient id="gradB" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={PALETTE.primary} stopOpacity={0.45} />
                    <stop offset="100%" stopColor={PALETTE.primary} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#EEF4F5" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: PALETTE.primary, fontSize: 10 }} />
                <YAxis hide />
                <ReTooltip cursor={{ stroke: PALETTE.primary }} contentStyle={{ borderRadius: 12, border: "1px solid #E6EFF0", fontFamily: "Inter, Geist, system-ui" }} />
                <Area type="monotone" dataKey="value" stroke={PALETTE.primary} strokeWidth={1.5} fill="url(#gradB)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid gap-2">
            {assets.map((a) => (
              <div key={a.sym} className="flex items-center justify-between rounded-xl bg-[#F7FAFA] p-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-white grid place-items-center text-sm font-medium text-[#4F5D61]" style={useLetterSpacing()}>{a.sym}</div>
                  <div>
                    <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>{a.name}</div>
                    <div className="text-xs text-[#99B3B6]">{a.pct}%</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>${a.value.toLocaleString()}</div>
                  <div className={`text-xs ${a.change >= 0 ? "text-[#4F5D61]" : "text-[#FF6E35]"}`}>{a.change >= 0 ? "+" : ""}{a.change}%</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>Yield & Staking</CardTitle>
          <CardDescription className="text-xs text-[#99B3B6]">Passive rewards</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 grid gap-3 md:grid-cols-3">
          {["ETH Staking", "SOL Earn", "USDC Vault"].map((name, i) => (
            <div key={i} className="rounded-2xl bg-[#F7FAFA] p-4">
              <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>{name}</div>
              <div className="mt-1 text-xs text-[#99B3B6]">APR {i === 0 ? "3.8%" : i === 1 ? "7.2%" : "5.0%"}</div>
              <Button className="mt-3 h-9 rounded-xl bg-[#4F5D61] text-white w-full">Manage</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function TradePage() {
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState(1000);
  return (
    <div className="grid gap-4">
      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>Buy / Sell</CardTitle>
            <Tabs value={side} onValueChange={(v) => setSide(v as any)} className="hidden md:block">
              <TabsList className="bg-[#F3F7F8]">
                <TabsTrigger value="buy">Buy</TabsTrigger>
                <TabsTrigger value="sell">Sell</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <CardDescription className="text-xs text-[#99B3B6]">Instantly trade popular assets</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-[#F7FAFA] p-4">
            <div className="mb-3 md:hidden">
              <Tabs value={side} onValueChange={(v) => setSide(v as any)}>
                <TabsList className="bg-white">
                  <TabsTrigger value="buy">Buy</TabsTrigger>
                  <TabsTrigger value="sell">Sell</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <Label className="text-xs text-[#4F5D61]" style={useLetterSpacing()}>You {side}</Label>
            <div className="mt-2 flex items-center gap-2">
              <Input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="h-12 rounded-2xl border-[#E1EBEC] text-[#4F5D61]" />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-12 rounded-2xl border-[#E1EBEC] text-[#4F5D61]">USDC <ChevronDown className="ml-2 h-4 w-4" /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="rounded-2xl">
                  <DropdownMenuLabel>Select asset</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {["USDC", "USD", "INR"].map((s) => (
                    <DropdownMenuItem key={s}>{s}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="mt-3 text-xs text-[#99B3B6]">Fee: 0.10% · Best route auto-selected</div>
            <Button className="mt-4 h-12 w-full rounded-2xl bg-[#4F5D61] text-white">Continue</Button>
          </div>
          <div className="rounded-2xl bg-[#F7FAFA] p-4">
            <Label className="text-xs text-[#4F5D61]" style={useLetterSpacing()}>You receive</Label>
            <div className="mt-2 flex items-center gap-2">
              <Input readOnly value={`${(amount / 35000).toFixed(4)}`} className="h-12 rounded-2xl border-[#E1EBEC] text-[#4F5D61]" />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-12 rounded-2xl border-[#E1EBEC] text-[#4F5D61]">BTC <ChevronDown className="ml-2 h-4 w-4" /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="rounded-2xl">
                  {["BTC", "ETH", "SOL"].map((s) => (
                    <DropdownMenuItem key={s}>{s}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-[#4F5D61]">
              <div className="rounded-xl bg-white p-3">Slippage <span className="float-right text-[#99B3B6]">0.5%</span></div>
              <div className="rounded-xl bg-white p-3">Route <span className="float-right text-[#99B3B6]">Auto</span></div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="grid gap-4">
      <Card className="border-0 shadow-sm bg-white">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src="https://i.pravatar.cc/100?img=13" />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
            <div>
              <div className="text-lg text-[#4F5D61]" style={useLetterSpacing()}>Aditya Singh</div>
              <div className="text-xs text-[#99B3B6]">0xA4...91b3 · Premium</div>
            </div>
            <div className="ml-auto">
              <Button variant="outline" className="rounded-2xl border-[#E1EBEC] text-[#4F5D61]">Manage Plan</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>Security</CardTitle>
          <CardDescription className="text-xs text-[#99B3B6]">Protect your account</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 grid gap-3 md:grid-cols-3">
          {["Biometrics", "MFA", "Recovery Kit"].map((name, i) => (
            <div key={i} className="rounded-2xl bg-[#F7FAFA] p-4">
              <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>{name}</div>
              <div className="mt-1 text-xs text-[#99B3B6]">Status: {i === 0 ? "Enabled" : "Recommended"}</div>
              <Button className="mt-3 h-9 rounded-xl bg-[#4F5D61] text-white w-full">{i === 0 ? "Manage" : "Enable"}</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="grid gap-4">
      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>Preferences</CardTitle>
          <CardDescription className="text-xs text-[#99B3B6]">Tweak your experience</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-[#F7FAFA] p-4">
            <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>Appearance</div>
            <div className="mt-2 text-xs text-[#99B3B6]">Mode: White</div>
            <Button variant="outline" className="mt-3 h-9 rounded-xl border-[#E1EBEC] text-[#4F5D61]">Customize</Button>
          </div>
          <div className="rounded-2xl bg-[#F7FAFA] p-4">
            <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>Notifications</div>
            <div className="mt-2 text-xs text-[#99B3B6]">Push, Email</div>
            <Button className="mt-3 h-9 rounded-xl bg-[#4F5D61] text-white">Configure</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-normal text-[#4F5D61]" style={useLetterSpacing()}>About</CardTitle>
          <CardDescription className="text-xs text-[#99B3B6]">Version, legal, help</CardDescription>
        </CardHeader>
        <CardContent className="pt-0 text-sm text-[#4F5D61]" style={useLetterSpacing()}>
          <div className="rounded-2xl bg-[#F7FAFA] p-4">
            <div>Version 1.0.0</div>
            <div className="mt-1 text-xs text-[#99B3B6]">© {new Date().getFullYear()} Aurelian Labs</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function CollapsibleRail({ current, setCurrent }: { current: string; setCurrent: (k: string) => void }) {
  const [open, setOpen] = useState(true);
  return (
    <div className={`hidden md:flex flex-col transition-all duration-300 ${open ? "w-56" : "w-18"}`}>
      <div className="flex items-center justify-between px-3 py-4">
        <BrandWordmark />
        <Button variant="ghost" size="icon" className="text-[#4F5D61]" onClick={() => setOpen(!open)}>
          <ChevronRight className={`h-5 w-5 transition-transform ${open ? "rotate-0" : "rotate-180"}`} />
        </Button>
      </div>
      <nav className="px-2">
        {NAV_ITEMS.map((item) => (
          <Button
            key={item.key}
            variant={current === item.key ? "default" : "ghost"}
            className={`${current === item.key ? "bg-[#4F5D61] text-white" : "text-[#4F5D61]"} mb-1 w-full justify-start rounded-2xl`}
            onClick={() => setCurrent(item.key)}
          >
            <item.icon className="mr-2 h-4 w-4" />
            <span className={`${open ? "inline" : "hidden"}`}>{item.label}</span>
          </Button>
        ))}
      </nav>
      <div className="mt-auto px-3 py-4">
        <div className={`rounded-2xl bg-[#F7FAFA] p-3 ${open ? "" : "text-center"}`}>
          <div className="text-xs text-[#99B3B6]">Status</div>
          <div className="text-sm text-[#4F5D61]" style={useLetterSpacing()}>All systems normal</div>
        </div>
      </div>
    </div>
  );
}

function MobileNav({ current, setCurrent }: { current: string; setCurrent: (k: string) => void }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden text-[#4F5D61]"><Menu className="h-5 w-5" /></Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0">
        <SheetHeader className="px-4 py-3">
          <SheetTitle><BrandWordmark /></SheetTitle>
        </SheetHeader>
        <nav className="px-2 py-2">
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.key}
              variant={current === item.key ? "default" : "ghost"}
              className={`${current === item.key ? "bg-[#4F5D61] text-white" : "text-[#4F5D61]"} mb-1 w-full justify-start rounded-2xl`}
              onClick={() => setCurrent(item.key)}
            >
              <item.icon className="mr-2 h-4 w-4" />
              {item.label}
            </Button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function TopBar({ current, setCurrent }: { current: string; setCurrent: (k: string) => void }) {
  return (
    <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#EEF4F5] bg-white px-3 py-3 md:px-6">
      <MobileNav current={current} setCurrent={setCurrent} />
      <div className="hidden md:block"><BrandWordmark /></div>
      <div className="ml-auto flex items-center gap-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full text-[#4F5D61]"><Bell className="h-5 w-5" /></Button>
            </TooltipTrigger>
            <TooltipContent>Notifications</TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <Avatar className="h-8 w-8">
          <AvatarImage src="https://i.pravatar.cc/100?img=5" />
          <AvatarFallback>AU</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}

function BottomBar({ current, setCurrent }: { current: string; setCurrent: (k: string) => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 gap-1 border-t border-[#E6EFF0] bg-white p-2 md:hidden">
      {NAV_ITEMS.map((item) => (
        <button key={item.key} onClick={() => setCurrent(item.key)} className={`rounded-xl py-2 ${current === item.key ? "bg-[#F7FAFA]" : ""}`}>
          <div className={`mx-auto grid place-items-center text-xs ${current === item.key ? "text-[#4F5D61]" : "text-[#99B3B6]"}`}>
            <item.icon className="mb-1 h-4 w-4" />
            {item.label}
          </div>
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [current, setCurrent] = useState<string>("home");
  const ls = useLetterSpacing();
  const Page = useMemo(() => {
    switch (current) {
      case "home":
        return <HomePage />;
      case "portfolio":
        return <PortfolioPage />;
      case "trade":
        return <TradePage />;
      case "profile":
        return <ProfilePage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <HomePage />;
    }
  }, [current]);

  return (
    <div className="min-h-[100dvh] bg-white" style={{ fontFamily: "Inter, Geist, ui-sans-serif, system-ui" }}>
      {/* Global theme accents */}
      <style>{`
        :root {
          --aurelian-primary: ${PALETTE.primary};
          --aurelian-blue: ${PALETTE.blue};
          --aurelian-orange: ${PALETTE.orange};
        }
      `}</style>
      <TopBar current={current} setCurrent={setCurrent} />
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-[220px_1fr]">
        <CollapsibleRail current={current} setCurrent={setCurrent} />
        <main className="relative px-3 pb-24 pt-4 md:px-6 md:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="grid gap-4"
            >
              {Page}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <BottomBar current={current} setCurrent={setCurrent} />
    </div>
  );
}
