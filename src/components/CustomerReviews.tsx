import { Card, CardContent } from "@/components/ui/card";
import { Star, MessageSquare } from "lucide-react";

export default function CustomerReviews() {
  const reviews = [
    {
      name: "JOE",
      date: "on 31/07/2025",
      rating: 5,
      review: "Easy to select phone was as they described and super fast delivery!"
    },
    {
      name: "Steve Ant",
      date: "on 29/07/2025",
      rating: 5,
      review: "Easy to use interface, plenty of good cheap options. Phone came quickly and in the advertised condition. Very happy with my purchase."
    },
    {
      name: "MJT",
      date: "on 29/07/2025",
      rating: 5,
      review: "Easy to purchase and quick delivery It was easy to find the right products Very satisfied with everything"
    }
  ];

  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900">
                PRODUCT REVIEW
              </h2>
              <p className="text-sm text-gray-600">from productreview.com.au</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <StarRating rating={4} />
            <span className="text-lg font-bold text-gray-900">4.4</span>
            <span className="text-sm text-gray-600">from 733 reviews</span>
          </div>

          <p className="text-sm text-gray-600 mt-2">
            Sorted by <span className="font-bold">best</span> reviews
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="bg-white border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="font-bold text-gray-900 mb-1">{review.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{review.date}</p>
                  <StarRating rating={review.rating} />
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {review.review}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Link to all reviews */}
        <div className="text-center mt-8">
          <a
            href="#"
            className="text-primary font-semibold hover:underline"
          >
            View all reviews on ProductReview.com.au
          </a>
        </div>
      </div>
    </section>
  );
}
