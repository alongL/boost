import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeatureCards() {
  const features = [
    {
      icon: "https://ext.same-assets.com/1728893910/2403691825.svg",
      title: "Full Telstra Prepaid Mobile Network Coverage",
      description: "Covers around 1 million km² more than any other mobile network.",
      buttonText: "MORE INFO",
      href: "#"
    },
    {
      icon: "https://ext.same-assets.com/1728893910/1375970609.svg",
      title: "No lock-in Contracts",
      description: "Enjoy the freedom of Prepaid. Know what you get and when you get it with no additional costs.",
      buttonText: "MORE INFO",
      href: "#"
    },
    {
      icon: "https://ext.same-assets.com/1728893910/1645542621.svg",
      title: "Bring your own Number",
      description: "Bring to Boost Mobile your existing number in just a few easy steps. or you can grab one of ours. It's up to you.",
      buttonText: "MORE INFO",
      href: "#"
    },
    {
      icon: "https://ext.same-assets.com/1728893910/4174119981.svg",
      title: "Connect faster with eSIM",
      description: "Get connected faster in just a few taps without waiting for a physical SIM to arrive post.",
      buttonText: "MORE INFO",
      href: "#"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-primary/10 rounded-full">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-8 h-8"
                  />
                </div>
                <CardTitle className="text-lg font-bold text-gray-900 leading-tight">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-sm text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </CardDescription>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-white font-semibold"
                >
                  {feature.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
