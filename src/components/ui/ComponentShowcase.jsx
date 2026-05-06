//import  { useState } from "react";
import Button from "./Button";
import { Card, CardHeader, CardBody, CardFooter } from "./Card";
import Badge from "./Badge";
import Carousel from "./Carousel";
import Input from "./Input";
import WhatsAppFloat from "./WhatsappFloat";

const ComponentShowcase = () => {
 // const [inputValue, setInputValue] = useState("");

  const carouselItems = [
    "Slide 1 - Fashion",
    "Slide 2 - Style",
    "Slide 3 - Elegance",
  ];

  return (
    <section id="showcase" className="min-h-screen bg-black text-white py-16 px-5">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-5xl font-bold text-center mb-16">
          Component Showcase
        </h1>

        {/* Buttons Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 border-b border-gray-700 pb-4">
            Buttons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-3">
              <p className="text-sm text-gray-400 mb-3">Primary Variants</p>
              <Button variant="primary" size="sm">
                Small
              </Button>
              <Button variant="primary" size="md">
                Medium
              </Button>
              <Button variant="primary" size="lg">
                Large
              </Button>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-gray-400 mb-3">Secondary Variants</p>
              <Button variant="secondary" size="sm">
                Small
              </Button>
              <Button variant="secondary" size="md">
                Medium
              </Button>
              <Button variant="secondary" size="lg">
                Large
              </Button>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-gray-400 mb-3">Outline Variants</p>
              <Button variant="outline" size="sm">
                Small
              </Button>
              <Button variant="outline" size="md">
                Medium
              </Button>
              <Button variant="outline" size="lg">
                Large
              </Button>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-gray-400 mb-3">Ghost Variants</p>
              <Button variant="ghost" size="sm">
                Small
              </Button>
              <Button variant="ghost" size="md">
                Medium
              </Button>
              <Button variant="ghost" size="lg">
                Large
              </Button>
            </div>
          </div>
        </div>

        {/* Badges Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 border-b border-gray-700 pb-4">
            Badges
          </h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-400 mb-3">Size Variants</p>
              <div className="flex flex-wrap gap-3">
                <Badge size="sm" variant="primary">
                  Small
                </Badge>
                <Badge size="md" variant="primary">
                  Medium
                </Badge>
                <Badge size="lg" variant="primary">
                  Large
                </Badge>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-3">Color Variants</p>
              <div className="flex flex-wrap gap-3">
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
                <Badge variant="gray">Gray</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 border-b border-gray-700 pb-4">
            Cards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <h3 className="text-xl font-bold">Card Title {i}</h3>
                </CardHeader>
                <CardBody>
                  <p className="text-gray-300">
                    This is a sample card component with a header, body, and
                    footer.
                  </p>
                </CardBody>
                <CardFooter>
                  <Badge variant="success" size="sm">
                    Active
                  </Badge>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Input Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 border-b border-gray-700 pb-4">
            Inputs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-400 mb-3">Size Variants</p>
              <div className="space-y-3">
                <Input size="sm" placeholder="Small input" />
                <Input size="md" placeholder="Medium input" />
                <Input size="lg" placeholder="Large input" />
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-3">Other Variants</p>
              <div className="space-y-3">
                <Input placeholder="Normal input" />
                <Input placeholder="Disabled input" disabled />
                <Input placeholder="Error input" error />
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 border-b border-gray-700 pb-4">
            Carousel
          </h2>
          <Carousel items={carouselItems} className="w-full" />
        </div>
      </div>

      <div className="">
        <WhatsAppFloat/>
      </div>
    </section>
  );
};

export default ComponentShowcase;
