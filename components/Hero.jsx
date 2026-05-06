import CodeAnimation from './CodeAnimation';
import LaptopFrame from './LaptopFrame';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-16"
    >
      {/* SR-only H1 for SEO/a11y. The visible headline + brand reveal lives
          inside the CodeAnimation's brand phase. */}
      <h1 className="sr-only">
        Cornerstone Tech — Building software that moves your business forward.
      </h1>

      {/* Laptop with VS Code on its screen — wider container with breathing room */}
      <div className="mx-auto max-w-screen-2xl px-4 pb-16 sm:px-6 lg:pb-24">
        <LaptopFrame>
          <CodeAnimation />
        </LaptopFrame>
      </div>
    </section>
  );
}
