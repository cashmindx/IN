
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const testimonials = [
  {
    name: "Alex Johnson",
    company: "Founder, Tech Innovators",
    image: "https://placehold.co/100x100.png",
    aiHint: "man smiling",
    quote: "Natalie's insights were invaluable. She helped us identify key growth areas we had completely overlooked. Our revenue has increased by 30% in just one quarter!",
  },
  {
    name: "Samantha Lee",
    company: "Marketing Director, Creative Solutions",
    image: "https://placehold.co/100x100.png",
    aiHint: "woman business professional",
    quote: "The strategic advice we received was not only practical but also tailored perfectly to our unique challenges. It's like having a top-tier consultant on speed dial.",
  },
  {
    name: "Michael Chen",
    company: "CEO, E-Commerce Experts",
    image: "https://placehold.co/100x100.png",
    aiHint: "man portrait",
    quote: "I was skeptical at first, but the depth of analysis and the actionable strategies provided by Natalie blew me away. InFlowCash is an essential tool for any serious entrepreneur.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="container py-16 sm:py-24">
       <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-headline">
        What Our
        <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
          {' '}
          Clients Say
        </span>
      </h2>
      <p className="text-center text-muted-foreground mb-12">
        Real stories from business owners who have transformed their companies with us.
      </p>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name}>
            <CardContent className="pt-6">
              <p className="text-muted-foreground mb-4">"{testimonial.quote}"</p>
            </CardContent>
            <CardHeader className="flex flex-row items-center gap-4 pt-0">
                <Avatar>
                    <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
