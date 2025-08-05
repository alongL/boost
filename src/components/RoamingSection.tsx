import { Button } from "@/components/ui/button";

export default function RoamingSection() {
  return (
    <section className="w-full">
      <div className="grid lg:grid-cols-2">
        {/* International Roaming */}
        <div className="relative min-h-96 bg-gray-900 text-white overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src="https://ext.same-assets.com/1728893910/2902879106.jpeg"
              alt="Woman in city"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gray-900/70"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 p-8 lg:p-12 h-full flex flex-col justify-center">
            <div className="max-w-md">
              <h2 className="text-3xl lg:text-4xl font-black mb-6 leading-tight">
                ROAM IN<br />
                MORE PLACES<br />
                FOR LESS THAN<br />
                <span className="text-primary italic">$3 A DAY!</span>
              </h2>

              <h3 className="text-xl font-bold mb-4 text-primary">
                With Boost Int. Roaming
              </h3>

              <p className="text-sm mb-6 leading-relaxed">
                Roam to 42 countries on our $40 roaming pack with 14-day expiry. Terms Apply.
              </p>

              <Button
                className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full font-bold"
              >
                MORE INFO
              </Button>
            </div>
          </div>
        </div>

        {/* eSIM Section */}
        <div className="relative min-h-96 bg-gray-100 overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0">
            <img
              src="https://ext.same-assets.com/1728893910/612288766.png"
              alt="Background pattern"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Background image */}
          <div className="absolute right-0 top-0 w-1/2 h-full">
            <img
              src="https://ext.same-assets.com/1728893910/516553716.png"
              alt="Person with phone"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 p-8 lg:p-12 h-full flex flex-col justify-center">
            <div className="max-w-md">
              <h2 className="text-3xl lg:text-4xl font-black mb-6 leading-tight text-gray-900">
                CONNECT IN<br />
                MORE PLACES<br />
                WITH <span className="text-primary font-black">eSIM</span>
              </h2>

              <h3 className="text-xl font-bold mb-4 text-primary">
                Faster, Easier, Smarter Connectivity
              </h3>

              <p className="text-sm mb-2 text-gray-700">
                No more waiting for a physical SIM. Get connected in just a few taps using the My Boost Mobile app.
              </p>

              <p className="text-sm font-bold mb-6 text-gray-900">
                Make the switch to eSIM today.
              </p>

              <Button
                className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full font-bold"
              >
                MORE INFO
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
