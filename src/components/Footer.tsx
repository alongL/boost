import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Things you need to know section */}
      <div className="bg-gray-100 text-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-black mb-4">Things you need to know</h3>
          <div className="text-sm leading-relaxed space-y-2">
            <p>
              All data offers are valid for new customers only who activate a value SIM (includes first recharge)
              or $2 SIM and recharge between 8 July 2025 – 6 October 2025. <span className="italic">More</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Boost Service */}
            <div>
              <h4 className="text-lg font-bold mb-4">BOOST SERVICE</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Activate</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Recharge</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Roaming</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Deals & Offers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Buy a SIM</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">eSIM</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Prepaid Plans</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Why Boost</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">The Refurb Shop</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Win with Boost</a></li>
              </ul>
            </div>

            {/* Useful Info */}
            <div>
              <h4 className="text-lg font-bold mb-4">USEFUL INFO</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Help & Support</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Download App</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Coverage</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Shipping & Delivery</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Find a Store</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Feedback & Complaints</a></li>
              </ul>
            </div>

            {/* Legal Info */}
            <div>
              <h4 className="text-lg font-bold mb-4">LEGAL INFO</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Important Info</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Use</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Competition Terms</a></li>
              </ul>
            </div>

            {/* About Boost Mobile */}
            <div>
              <h4 className="text-lg font-bold mb-4">ABOUT BOOST MOBILE</h4>
              <div className="text-sm leading-relaxed">
                <p className="mb-2">
                  <span className="font-bold">Boost uses full coverage of the Telstra Prepaid Mobile</span>
                </p>
                <p>
                  Network that covers around 1 million km² more than any other mobile network.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-700" />

      {/* Bottom footer */}
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2025 Boost Mobile Australia
            </p>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">Follow Us</span>
              <div className="flex space-x-3">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
