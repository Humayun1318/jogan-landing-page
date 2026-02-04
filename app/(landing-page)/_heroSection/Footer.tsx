import Image from "next/image";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import {} from // Social icons from Heroicons (you can customize or use SVGs)
// Using simple outline icons for social
// If you want exact logos (LinkedIn, Facebook, etc.), you'll need to use SVGs manually
"@heroicons/react/24/solid";

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-3 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Logo + Description + Social */}
          <div className="relative -top-9">
            <div className=" relative  w-36 h-36 ">
              <Image
                src="/logo-jogan.png" // replace with your logo path
                alt="Jogan Logo"
                width={140}
                height={40}
                className="object-contain h-full w-full"
              />
            </div>

            <p className="text-gray-700 max-w-sm leading-relaxed mb-6">
              Jogan is an all-in-one hub that brings essential services together
              to help SMEs and MSMEs grow sustainably.
            </p>

            <div className="flex items-center gap-4 text-2xl">
              {/* Social links: you can replace these with actual SVG logos if needed */}
              <a
                href="https://www.linkedin.com/company/jogan1/"
                className="text-blue-700 hover:opacity-80 cursor-pointer "
              >
                {/* LinkedIn SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11.75 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.785-1.75-1.752 0-.968.784-1.75 1.75-1.75s1.75.782 1.75 1.75c0 .967-.784 1.752-1.75 1.752zm13.25 11.268h-3v-5.604c0-1.337-.026-3.065-1.868-3.065-1.869 0-2.156 1.46-2.156 2.969v5.7h-3v-10h2.882v1.367h.041c.401-.758 1.379-1.556 2.838-1.556 3.036 0 3.596 2.005 3.596 4.611v5.578z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1Di3Z8KqW4/?mibextid=wwXIfr"
                className="text-blue-600 hover:opacity-80 cursor-pointer"
              >
                {/* Facebook SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6"
                >
                  <path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .732.592 1.324 1.325 1.324h11.495v-9.294h-3.125v-3.622h3.125v-2.671c0-3.097 1.892-4.785 4.659-4.785 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.796.716-1.796 1.765v2.313h3.587l-.467 3.622h-3.12v9.294h6.116c.733 0 1.325-.592 1.325-1.325v-21.35c0-.733-.592-1.325-1.325-1.325z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-pink-600 hover:opacity-80 cursor-pointer"
              >
                {/* Instagram SVG */}
                {/* <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.337 3.608 1.313.975.976 1.25 2.243 1.312 3.608.058 1.266.069 1.646.069 4.849 0 3.204-.012 3.584-.07 4.85-.062 1.366-.337 2.633-1.312 3.608-.975.975-2.242 1.25-3.608 1.312-1.266.058-1.646.069-4.85.069-3.204 0-3.584-.012-4.85-.07-1.366-.062-2.633-.337-3.608-1.312-.975-.975-1.25-2.242-1.312-3.608-.058-1.266-.069-1.646-.069-4.85 0-3.203.012-3.583.07-4.849.062-1.366.337-2.633 1.312-3.608.975-.975 2.242-1.25 3.608-1.312 1.266-.058 1.646-.069 4.85-.069zm0-2.163c-3.259 0-3.667.012-4.947.072-1.633.074-3.083.388-4.214 1.52-1.13 1.131-1.446 2.581-1.52 4.214-.06 1.28-.072 1.688-.072 4.947s.012 3.667.072 4.947c.074 1.633.389 3.083 1.52 4.214 1.131 1.13 2.581 1.446 4.214 1.52 1.28.06 1.688.072 4.947.072s3.667-.012 4.947-.072c1.633-.074 3.083-.389 4.214-1.52 1.13-1.131 1.446-2.581 1.52-4.214.06-1.28.072-1.688.072-4.947s-.012-3.667-.072-4.947c-.074-1.633-.389-3.083-1.52-4.214-1.131-1.131-2.581-1.446-4.214-1.52-1.28-.06-1.688-.072-4.947-.072z" />
                  <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.206 0-4-1.794-4-4s1.794-4 4-4 4 1.794 4 4-1.794 4-4 4z" />
                  <circle cx="18.406" cy="5.594" r="1.44" />
                </svg> */}
              </a>
              <a href="#" className="text-red-600 hover:opacity-80">
                {/* YouTube SVG */}
                {/* <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6"
                >
                  <path d="M23.498 6.186c-.277-1.034-1.093-1.85-2.127-2.127-1.879-.502-9.371-.502-9.371-.502s-7.492 0-9.371.502c-1.034.277-1.85 1.093-2.127 2.127-.502 1.879-.502 5.796-.502 5.796s0 3.917.502 5.796c.277 1.034 1.093 1.85 2.127 2.127 1.879.502 9.371.502 9.371.502s7.492 0 9.371-.502c1.034-.277 1.85-1.093 2.127-2.127.502-1.879.502-5.796.502-5.796s0-3.917-.502-5.796zm-13.498 9.814v-8l6 4-6 4z" />
                </svg> */}
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Quick Link
            </h3>

            <ul className="space-y-3 text-gray-700">
              <li>
                <a href="#" className="hover:text-black cursor-pointer">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black cursor-pointer">
                  Career
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black cursor-pointer">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Contact
            </h3>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="flex items-start gap-2">
                <MapPinIcon className="w-5 h-5 text-gray-500 mt-1" />
                House 117/A, CDA, Agrabad,
                <br />
                Chattogram, Bangladesh
              </p>

              <p className="flex items-center gap-2">
                <EnvelopeIcon className="w-5 h-5 text-gray-500" />
                contact@jogan.biz
              </p>

              <p className="flex items-center gap-2">
                <PhoneIcon className="w-5 h-5 text-gray-500" />
                +8801711752003
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12 mb-8">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center text-gray-700 text-sm">
          <span>© 2026 Jogan. All rights reserved</span>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-black cursor-pointer">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-black cursor-pointer ">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
