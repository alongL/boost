import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-100 to-orange-100 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://ext.same-assets.com/1728893910/1879335918.png"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-2xl">
          {/* Top label */}
          <div className="mb-6">
            <span className="text-sm font-medium text-gray-700">
              <span className="font-bold text-gray-900">Boost Mobile</span> Value Prepaid SIMs
            </span>
          </div>

          {/* Main heading */}
          <div className="mb-8">
            <h2 className="text-base font-medium text-gray-900 mb-2 tracking-wide">
              HAPPY 25TH TO US
            </h2>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-primary leading-none mb-4">
              WANNA
            </h1>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-primary leading-none mb-6">
              SLICE?
            </h1>
          </div>

          {/* Subheading */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Get on a Network
            </h3>
            <p className="text-xl text-gray-700">
              that <span className="italic font-medium">Cuts-it...</span>
            </p>
          </div>

          {/* CTA Button */}
          <Button
            size="lg"
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-base font-bold rounded-full"
          >
            SHOP NOW
          </Button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 right-0 w-1/2 h-full">
        <div className="relative w-full h-full">
          {/* This would be where the person with cake/paint image would be positioned */}
        </div>
      </div>
    </section>
  );
}
