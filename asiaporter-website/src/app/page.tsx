import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <section className="bg-white dark:bg-gray-900">
        <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
          <div className="mr-auto place-self-center lg:col-span-7">
            <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl dark:text-white">
              Your Trusted Sourcing Partner in China
            </h1>
            <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">
              Asiaporter helps you navigate the complexities of sourcing from
              China. We offer a comprehensive suite of services to ensure your
              success.
            </p>
            <Button asChild size="lg">
              <Link href="/services">Our Services</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Get a Free Quote</Link>
            </Button>
          </div>
          <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
            <img
              src="https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="mockup"
            />
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-900">
        <div className="py-8 px-4 mx-auto max-w-screen-xl sm:py-16 lg:px-6">
          <div className="max-w-screen-md">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
              Let us help you source from China.
            </h2>
            <p className="mb-8 font-light text-gray-500 sm:text-xl dark:text-gray-400">
              Our team of experts is ready to help you navigate the complexities
              of sourcing from China. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
              <Button asChild size="lg">
                <Link href="/contact">Get a Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-800">
        <div className="max-w-screen-xl px-4 py-8 mx-auto sm:py-16 lg:px-6">
          <div className="justify-center space-y-8 md:grid md:grid-cols-2 md:gap-12 md:space-y-0">
            <div>
              <h3 className="text-2xl font-bold dark:text-white">
                Product Sourcing
              </h3>
              <p className="mt-4 text-gray-500 dark:text-gray-400">
                We find the best suppliers for your products, ensuring quality
                and competitive pricing.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold dark:text-white">
                Company Formation
              </h3>
              <p className="mt-4 text-gray-500 dark:text-gray-400">
                We assist with the entire process of setting up your company
                in China, in over 10 cities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-900">
        <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
          <div className="mx-auto max-w-screen-sm text-center">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
              Testimonials
            </h2>
            <p className="mb-8 font-light text-gray-500 lg:mb-16 sm:text-xl dark:text-gray-400">
              See what our clients have to say about us.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="p-6 bg-gray-50 rounded-lg dark:bg-gray-800">
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                "Asiaporter has been an invaluable partner for our business.
                They have helped us to source high-quality products at a
                competitive price, and their team is always available to
                answer our questions."
              </p>
              <div className="mt-4">
                <p className="text-base font-semibold text-gray-900 dark:text-white">
                  John Doe
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  CEO, ABC Company
                </p>
              </div>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg dark:bg-gray-800">
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                "We have been working with Asiaporter for several years now,
                and we have always been impressed with their professionalism
                and attention to detail. We would highly recommend them to
                anyone looking to source products from China."
              </p>
              <div className="mt-4">
                <p className="text-base font-semibold text-gray-900 dark:text-white">
                  Jane Smith
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Founder, XYZ Inc.
                </p>
              </div>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg dark:bg-gray-800">
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                "Asiaporter has been a game-changer for our business. They
                have helped us to streamline our sourcing process and have
                saved us a significant amount of time and money."
              </p>
              <div className="mt-4">
                <p className="text-base font-semibold text-gray-900 dark:text-white">
                  Peter Jones
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Owner, 123 Corp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
