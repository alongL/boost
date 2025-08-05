import { Button } from "@/components/ui/button";

export default function RefurbShop() {
  return (
    <section className="w-full">
      {/* Hero banner */}
      <div className="relative min-h-96 bg-gradient-to-r from-blue-600 to-teal-600 text-white overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-teal-900"></div>

        {/* Content */}
        <div className="relative z-10 p-8 lg:p-12 h-full flex items-center">
          <div className="max-w-2xl">
            <h3 className="text-sm font-bold mb-2 tracking-wide">
              REFURB SHOP
            </h3>
            <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">
              FREE SIM<br />
              WITH ALL<br />
              REFURBS
            </h2>

            <p className="text-lg mb-6 leading-relaxed">
              That's right all refurbs include a FREE<br />
              $39 SIM and express delivery.
            </p>

            <Button
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-bold"
            >
              SHOP NOW
            </Button>
          </div>
        </div>
      </div>

      {/* Information section */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-gray-900 mb-6">
            The Refurb shop
          </h2>

          <div className="max-w-4xl mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              <a href="#" className="font-bold text-primary hover:underline">Boost Refurb phones</a>,
              iPads and smartwatches give you access to the best devices for just a fraction of the price.
              Fully checked and double checked, polished and buffed, PLUS backed with a 30 day guarantee
              and 12 month warranty.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              FREE express shipping on all orders anywhere in Australia and next day delivery in metro areas.
            </p>

            <p className="text-center">
              <a href="#" className="font-bold text-primary hover:underline">
                Click here to check it out.
              </a>
            </p>
          </div>

          <p className="text-sm text-gray-500 italic text-center">
            Boost refurbished phones are supported & supplied by Alegre.
          </p>
        </div>
      </div>
    </section>
  );
}
