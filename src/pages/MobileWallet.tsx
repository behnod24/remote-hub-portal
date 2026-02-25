import { useState } from "react";
import {
  Search,
  BarChart3,
  Bell,
  Plus,
  ArrowLeftRight,
  Building2,
  MoreHorizontal,
  Home,
  TrendingUp,
  ArrowUpDown,
  Bitcoin,
  Heart,
  ChevronRight,
  Repeat,
} from "lucide-react";

const transactions = [
  {
    id: 1,
    from: "SGD",
    to: "USD",
    time: "Today, 23:27",
    amountPrimary: "+US$1.49",
    amountSecondary: "-$2",
    icon: "🇸🇬",
    iconTo: "🇺🇸",
  },
  {
    id: 2,
    from: "SGD",
    to: "USD",
    time: "Today, 23:27",
    amountPrimary: "-$2",
    amountSecondary: "+US$1.49",
    icon: "🇸🇬",
    iconTo: "🇺🇸",
  },
];

const quickActions = [
  { label: "Add money", icon: Plus },
  { label: "Move", icon: ArrowLeftRight },
  { label: "Details", icon: Building2 },
  { label: "More", icon: MoreHorizontal },
];

const bottomNavItems = [
  { label: "Home", icon: Home, active: true },
  { label: "Invest", icon: TrendingUp, active: false },
  { label: "Payments", icon: ArrowUpDown, active: false },
  { label: "Crypto", icon: Bitcoin, active: false },
  { label: "Lifestyle", icon: Heart, active: false },
];

export default function MobileWallet() {
  const [activeSlide] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="w-[375px] h-[812px] bg-white rounded-[40px] shadow-2xl overflow-hidden relative flex flex-col">
        {/* Status Bar */}
        <div className="flex items-center justify-between px-8 pt-3 pb-1">
          <span className="text-sm font-semibold text-black">9:41</span>
          <div className="flex items-center gap-1">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <rect x="0" y="5" width="3" height="7" rx="1" fill="black" />
              <rect x="4.5" y="3.5" width="3" height="8.5" rx="1" fill="black" />
              <rect x="9" y="1.5" width="3" height="10.5" rx="1" fill="black" />
              <rect x="13.5" y="0" width="3" height="12" rx="1" fill="black" />
            </svg>
            <svg width="15" height="12" viewBox="0 0 15 12" fill="none">
              <path
                d="M7.5 3.6C9.3 3.6 10.9 4.3 12.1 5.4L13.5 4C11.9 2.5 9.8 1.6 7.5 1.6C5.2 1.6 3.1 2.5 1.5 4L2.9 5.4C4.1 4.3 5.7 3.6 7.5 3.6Z"
                fill="black"
              />
              <path
                d="M7.5 6.8C8.6 6.8 9.6 7.2 10.4 7.9L11.8 6.5C10.6 5.5 9.1 4.8 7.5 4.8C5.9 4.8 4.4 5.4 3.2 6.5L4.6 7.9C5.4 7.2 6.4 6.8 7.5 6.8Z"
                fill="black"
              />
              <circle cx="7.5" cy="10.5" r="1.5" fill="black" />
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect
                x="0"
                y="1"
                width="22"
                height="10"
                rx="2"
                stroke="black"
                strokeOpacity="0.35"
              />
              <rect x="1.5" y="2.5" width="16" height="7" rx="1" fill="black" />
              <path
                d="M23 4.5V7.5C23.8 7.2 24.5 6.2 24.5 6C24.5 5.8 23.8 4.8 23 4.5Z"
                fill="black"
                fillOpacity="0.4"
              />
            </svg>
          </div>
        </div>

        {/* Header Row */}
        <div className="flex items-center justify-between px-5 py-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
              B
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white" />
          </div>
          <div className="flex items-center gap-5">
            <button className="text-gray-800 hover:text-gray-600 transition-colors">
              <Search size={22} strokeWidth={2} />
            </button>
            <button className="text-gray-800 hover:text-gray-600 transition-colors">
              <BarChart3 size={22} strokeWidth={2} />
            </button>
            <button className="text-gray-800 hover:text-gray-600 transition-colors">
              <Bell size={22} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-20">
          {/* Balance Card */}
          <div className="mx-4 rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 p-5 text-white relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5" />

            <div className="relative z-10">
              <p className="text-blue-100 text-sm font-medium mb-1">
                Personal · All accounts
              </p>
              <h1 className="text-4xl font-bold tracking-tight mb-4">$19.98</h1>
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors text-white text-sm font-medium px-4 py-2 rounded-full">
                Accounts
              </button>
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-4 mb-5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`rounded-full transition-all ${
                  i === activeSlide
                    ? "w-6 h-2 bg-blue-600"
                    : "w-2 h-2 bg-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Quick Actions */}
          <div className="flex items-center justify-around px-6 mb-6">
            {quickActions.map((action) => (
              <button
                key={action.label}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-14 h-14 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center group-active:scale-95">
                  <action.icon size={22} className="text-gray-800" strokeWidth={1.8} />
                </div>
                <span className="text-xs text-gray-600 font-medium">
                  {action.label}
                </span>
              </button>
            ))}
          </div>

          {/* Transactions Section */}
          <div className="mx-4 rounded-2xl bg-gray-900 p-4 mb-5">
            {transactions.map((tx, index) => (
              <div key={tx.id}>
                <div className="flex items-center gap-3 py-3">
                  {/* Currency exchange icon */}
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <Repeat size={18} className="text-gray-400" />
                  </div>

                  {/* Transaction details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-white text-sm font-medium">
                        {tx.from}
                      </span>
                      <ChevronRight size={12} className="text-gray-500" />
                      <span className="text-white text-sm font-medium">
                        {tx.to}
                      </span>
                    </div>
                    <p className="text-gray-500 text-xs mt-0.5">{tx.time}</p>
                  </div>

                  {/* Amounts */}
                  <div className="text-right">
                    <p
                      className={`text-sm font-medium ${
                        tx.amountPrimary.startsWith("+")
                          ? "text-green-400"
                          : "text-white"
                      }`}
                    >
                      {tx.amountPrimary}
                    </p>
                    <p className="text-gray-500 text-xs mt-0.5">
                      {tx.amountSecondary}
                    </p>
                  </div>
                </div>
                {index < transactions.length - 1 && (
                  <div className="border-b border-gray-800" />
                )}
              </div>
            ))}

            {/* See all */}
            <button className="w-full text-center pt-3 mt-1">
              <span className="text-blue-400 text-sm font-medium hover:text-blue-300 transition-colors">
                See all
              </span>
            </button>
          </div>

          {/* Products Section */}
          <div className="px-5 mb-6">
            <button className="flex items-center gap-1 group">
              <h2 className="text-base font-semibold text-gray-900">
                Products for you
              </h2>
              <ChevronRight
                size={18}
                className="text-gray-400 group-hover:text-gray-600 transition-colors"
              />
            </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 pb-6 pt-2">
          <div className="flex items-center justify-around">
            {bottomNavItems.map((item) => (
              <button
                key={item.label}
                className="flex flex-col items-center gap-1 py-1 min-w-[56px]"
              >
                <item.icon
                  size={22}
                  className={
                    item.active ? "text-blue-600" : "text-gray-400"
                  }
                  strokeWidth={item.active ? 2.2 : 1.8}
                />
                <span
                  className={`text-[10px] font-medium ${
                    item.active ? "text-blue-600" : "text-gray-400"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </div>
          {/* Home indicator bar */}
          <div className="flex justify-center mt-2">
            <div className="w-32 h-1 bg-black rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
