import Image from 'next/image';
import {
    BuildingStorefrontIcon,
    ShoppingBagIcon,
    ArrowRightIcon
} from '@heroicons/react/24/outline';

export default function SecondSection() {
    return (
      <div className="px-4 sm:px-0">
        {/* Top Left Logo & Name */}
        <div className="flex items-center mb-12">
          <div className="relative w-14 h-14 md:w-16 md:h-16">
            <Image
              src="/lg.png" // Your logo here
              alt="Jogan Logo"
              width={64}
              height={64}
              className="object-contain filter brightness-0 contrast-100"
            />
          </div>
          {/* <span className="ml-4 text-2xl md:text-3xl font-bold text-gray-900">Jogan</span> */}
        </div>

        {/* Main Content */}
        <div className="">
          {/* Description */}
          <div className="">
            <h4 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-snug mb-6">
              We help retailers restock essentials at fair prices with
              dependable delivery and simple ordering. From sourcing to
              doorstep- Jogan makes procurement easy for neighborhood shops.
            </h4>
          </div>

          {/* Three Boxes Section */}
          <div className="relative">
            {/* Main Container - Ensures all boxes stay in one line */}
            <div className="flex flex-col md:flex-row items-stretch">
              {/* Box 1: Manufacturer/Suppliers */}
              <div className="flex-1 md:mr-8 lg:mr-12 relative">
                <div
                  className="bg-white border-2 border-gray-200 rounded-2xl p-6 md:p-8 
                      min-h-[280px] md:h-[320px] flex flex-col items-center justify-center text-center
                      shadow-lg"
                >
                  <div className="mb-6">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                      <BuildingStorefrontIcon className="w-12 h-12 md:w-14 md:h-14 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                    Manufacturer/Suppliers
                  </h3>
                </div>

                {/* Mobile Arrow - Below Box 1 */}
                <div className="md:hidden flex justify-center my-6">
                  <div className="flex flex-col items-center">
                    <div className="h-12 w-0.5 bg-blue-500"></div>
                    <ArrowRightIcon className="w-8 h-8 text-blue-600 rotate-90 -my-1" />
                    <div className="h-12 w-0.5 bg-blue-500"></div>
                  </div>
                </div>
              </div>

              {/* Desktop Arrow 1 - Between Box 1 & Box 2 */}
              <div className="hidden md:flex items-center justify-center mx-2 lg:mx-4">
                <ArrowRightIcon className="w-10 h-10 lg:w-12 lg:h-12 text-blue-500" />
              </div>

              {/* Box 2: Jogan (Middle with Logo) */}
              <div className="flex-1 md:mx-4 lg:mx-8 relative">
                <div
                  className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 
                      min-h-[280px] md:h-[320px] flex flex-col items-center justify-center text-center
                      shadow-xl"
                >
                  <div className="mb-6 w-full h-full rounded-2xl">
                    <div className=" w-full h-full flex items-center justify-center mx-auto backdrop-blur-sm">
                      <div className="relative w-full h-full">
                        <Image
                          src="/lg.png"
                          alt="Jogan"
                          width={64}
                          height={64}
                          className="object-contain w-full h-full filter brightness-0 invert"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Arrow - Below Box 2 */}
                <div className="md:hidden flex justify-center my-6">
                  <div className="flex flex-col items-center">
                    <div className="h-12 w-0.5 bg-blue-500"></div>
                    <ArrowRightIcon className="w-8 h-8 text-blue-600 rotate-90 -my-1" />
                    <div className="h-12 w-0.5 bg-blue-500"></div>
                  </div>
                </div>
              </div>

              {/* Desktop Arrow 2 - Between Box 2 & Box 3 */}
              <div className="hidden md:flex items-center justify-center mx-2 lg:mx-4">
                <ArrowRightIcon className="w-10 h-10 lg:w-12 lg:h-12 text-blue-500" />
              </div>

              {/* Box 3: SHOP */}
              <div className="flex-1 md:ml-8 lg:ml-12">
                <div
                  className="bg-white border-2 border-gray-200 rounded-2xl p-6 md:p-8 
                      min-h-[280px] md:h-[320px] flex flex-col items-center justify-center text-center
                      shadow-lg"
                >
                  <div className="mb-6">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto">
                      <ShoppingBagIcon className="w-12 h-12 md:w-14 md:h-14 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                    SHOP
                  </h3>
                  <div className="mt-3 px-5 py-2 bg-gray-100 rounded-full">
                    <span className="text-base font-medium text-gray-700">
                      SMEs, MSMEs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600">
              Streamlined procurement for neighborhood retailers
            </p>
          </div>
        </div>
      </div>
    );
}