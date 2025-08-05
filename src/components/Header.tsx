"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Search, Menu, ChevronDown } from "lucide-react";

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Main navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="https://ext.same-assets.com/1728893910/3042191919.svg"
                alt="Boost Mobile"
                className="h-8 w-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="font-medium text-gray-900 hover:text-primary">
                      Shop
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="p-4 w-64">
                        <div className="space-y-2">
                          <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">SIM Cards</a>
                          <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">Phones</a>
                          <a href="#" className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">Accessories</a>
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <a href="#" className="font-medium text-gray-900 hover:text-primary">Deals</a>
              <a href="#" className="font-medium text-gray-900 hover:text-primary">Plans</a>
              <a href="#" className="font-medium text-gray-900 hover:text-primary">Coverage</a>
              <a href="#" className="font-medium text-gray-900 hover:text-primary">Why Boost</a>
              <a href="#" className="font-medium text-gray-900 hover:text-primary">Roaming</a>
              <a href="#" className="font-medium text-gray-900 hover:text-primary">Retailers</a>
              <a href="#" className="font-medium text-gray-900 hover:text-primary">Help</a>
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-gray-600 hover:text-primary"
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* Language selector */}
              <select className="border-none bg-transparent text-sm font-medium text-gray-900">
                <option>Eng</option>
              </select>

              {/* Sign In */}
              <Button
                variant="outline"
                className="hidden sm:inline-flex border-gray-300 text-gray-900 hover:bg-gray-50"
              >
                SIGN-IN
              </Button>

              {/* Mobile menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="mt-6 space-y-4">
                    <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">Shop</a>
                    <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">Deals</a>
                    <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">Plans</a>
                    <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">Coverage</a>
                    <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">Why Boost</a>
                    <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">Roaming</a>
                    <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">Retailers</a>
                    <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">Help</a>
                    <Button className="w-full mt-4">SIGN-IN</Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>

      {/* Search overlay */}
      {isSearchOpen && (
        <div className="bg-white border-b shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                autoFocus
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Most searched</h3>
              <div className="space-y-1">
                <a href="#" className="block text-sm text-gray-600 hover:text-primary">How do I activate a SIM?</a>
                <a href="#" className="block text-sm text-gray-600 hover:text-primary">Can I keep my number?</a>
                <a href="#" className="block text-sm text-gray-600 hover:text-primary">How do I recharge?</a>
                <a href="#" className="block text-sm text-gray-600 hover:text-primary">How do I use my mobile overseas?</a>
                <a href="#" className="block text-sm text-gray-600 hover:text-primary">How do I manage my service?</a>
                <a href="#" className="block text-sm text-gray-600 hover:text-primary">Shipping and delivery</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Secondary navigation bar */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-8 py-3">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">SHOP</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">PLANS</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">ACTIVATE</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">RECHARGE</a>
          </div>
        </div>
      </div>
    </header>
  );
}
