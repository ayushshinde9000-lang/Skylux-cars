export type Testimonial = {
  name: string;
  car: string;
  text: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Rohan Patil",
    car: "【entity-Toyota¦canonical_name=Toyota】 Fortuner",
    text: "Process was clear from first call to delivery. We saw the inspection report, price was fixed, no hidden charges. Very calm experience.",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80",
  },
  {
    name: "Priya Sharma",
    car: "Hyundai Creta SX",
    text: "I was worried about buying a used car, but the team showed full history and service records. Car was exactly as shown. Happy with the purchase.",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  },
  {
    name: "Amit Deshmukh",
    car: "Honda City i-VTEC",
    text: "Test drive was arranged on same day. EMI was explained clearly. Delivery was on time with all papers ready.",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80",
  },
  {
    name: "Sneha Kulkarni",
    car: "Mahindra XUV500",
    text: "Good collection of SUVs and honest advice. They did not push the expensive car, they suggested the right car for family use.",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
  },
];