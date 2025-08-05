import { Button } from "@/components/ui/button";

export default function PaymentAssistance() {
  return (
    <section className="relative py-16 bg-gradient-to-r from-orange-100 to-red-100 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-200 to-red-200"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight">
            ASSISTANCE IN PAYING<br />
            <span className="text-primary">YOUR BOOST MOBILE SERVICE</span>
          </h2>

          <h3 className="text-xl font-bold text-gray-900 mb-6">
            THERE ARE WAYS BOOST CAN HELP
          </h3>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            To Learn more about Telstra's Payment Assistance Policy below or if you prefer,
            use the Boost Mobile app, via the Payments tab.
          </p>

          <Button
            className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-bold"
          >
            LEARN MORE
          </Button>
        </div>
      </div>

      {/* Background pattern */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
        <img
          src="https://ext.same-assets.com/1728893910/612288766.png"
          alt="Background pattern"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
