export default function Awards() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main heading */}
        <div className="mb-12">
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">
            VOTED AUSTRALIA'S <br />
            BEST QUALITY
          </h2>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight">
            <span className="text-gray-900">&</span>{" "}
            <span className="text-primary">VALUE PREPAID PLANS</span>
          </h2>
        </div>

        {/* Description */}
        <div className="mb-12 max-w-4xl">
          <p className="text-lg text-gray-700 leading-relaxed">
            <span className="font-bold">We're proud to be recognised for what matters.</span> Unbeatable
            value, razor-sharp reliability and always putting you first. That's why we've won the 2025
            WeMoney Telco Awards for Best Quality and Best Annual Prepaid Plan.{" "}
            <a href="#" className="font-bold text-gray-900 underline hover:text-primary">
              Find out more.
            </a>
          </p>
        </div>

        {/* Awards grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Network Reliability */}
          <div className="text-center">
            <div className="mb-4">
              <img
                src="https://ext.same-assets.com/1728893910/1757295007.svg"
                alt="Mozo Award - Network Reliability"
                className="w-24 h-24 mx-auto"
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Network Reliability
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              Mozo Award Winner 2025
            </p>
            <a href="#" className="text-sm font-semibold text-primary hover:underline">
              Winner Network Reliability
            </a>
          </div>

          {/* Best for Quality */}
          <div className="text-center">
            <div className="mb-4">
              <img
                src="https://ext.same-assets.com/1728893910/295242399.png"
                alt="WeMoney Award - Best for Quality"
                className="w-24 h-24 mx-auto"
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Best for Quality
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              WeMoney Award Winner 2025
            </p>
            <a href="#" className="text-sm font-semibold text-primary hover:underline">
              Best for Quality Prepaid
            </a>
          </div>

          {/* Best Annual Prepaid Plan */}
          <div className="text-center">
            <div className="mb-4">
              <img
                src="https://ext.same-assets.com/1728893910/2498374706.png"
                alt="WeMoney Award - Best Annual Prepaid Plan"
                className="w-24 h-24 mx-auto"
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Best Annual Prepaid Plan
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              WeMoney Award Winner 2025
            </p>
            <a href="#" className="text-sm font-semibold text-primary hover:underline">
              Best Annual Prepaid Plan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
