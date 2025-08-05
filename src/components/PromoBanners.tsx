import { Button } from "@/components/ui/button";

export default function PromoBanners() {
  return (
    <section className="w-full">
      <div className="grid lg:grid-cols-2">
        {/* $300 SIM Deal */}
        <div className="bg-primary text-white px-8 py-12 lg:py-16">
          <div className="max-w-md">
            <h3 className="text-sm font-bold mb-2 tracking-wide">
              25TH BDAY DEAL
            </h3>
            <h2 className="text-4xl lg:text-5xl font-black mb-4 leading-tight">
              $300 SIM<br />
              FOR $250
            </h2>
            <p className="text-lg font-semibold mb-4">
              12 Month Expiry
            </p>
            <div className="text-sm mb-6 space-y-1">
              <p>Sale ends 11 Aug.</p>
              <p>On new activations.</p>
              <p>All for use in Aus.</p>
              <p>Online Only.</p>
            </div>
            <Button
              variant="secondary"
              className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-full font-bold"
            >
              SHOP NOW
            </Button>
          </div>

          {/* SIM Card Image */}
          <div className="mt-8 lg:mt-0 lg:absolute lg:right-8 lg:top-1/2 lg:transform lg:-translate-y-1/2">
            <img
              src="https://ext.same-assets.com/1728893910/2220227556.png"
              alt="$300 SIM Card"
              className="w-48 h-auto"
            />
          </div>
        </div>

        {/* 25th Birthday Deal */}
        <div className="bg-gray-900 text-white px-8 py-12 lg:py-16 relative overflow-hidden">
          <div className="max-w-md">
            <h3 className="text-sm font-bold mb-2 tracking-wide text-primary">
              HAPPY 25th TO US
            </h3>
            <h2 className="text-3xl lg:text-4xl font-black mb-4 leading-tight">
              Check<br />
              out our
            </h2>
            <h2 className="text-3xl lg:text-4xl font-black mb-6 leading-tight text-primary">
              Birthday<br />
              deals
            </h2>

            <div className="mb-6">
              <p className="text-lg font-bold mb-2">25GB Bonus</p>
              <div className="text-sm space-y-1">
                <p>Included with our 28 day plans. Plus more...</p>
                <p>Activate by 6 October. All for use in Aus.</p>
              </div>
            </div>

            <Button
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-bold"
            >
              SHOP NOW
            </Button>
          </div>

          {/* 25th Anniversary Badge */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
            <img
              src="https://ext.same-assets.com/1728893910/3159428315.png"
              alt="25 Years Badge"
              className="w-32 h-32 lg:w-40 lg:h-40"
            />
          </div>

          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://ext.same-assets.com/1728893910/2056593614.png"
              alt="Background pattern"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
