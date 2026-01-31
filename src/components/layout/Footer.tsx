import Link from 'next/link';
import { Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-16">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">
                Fair<span className="text-primary-600">Lingua</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 mb-4">
              The ethical language learning platform where tutors thrive.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
              ✓ Tutors keep 85%
            </div>
          </div>

          {/* Students */}
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-4">For Students</p>
            <div className="space-y-3">
              <Link href="/find-tutors" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Find Tutors</Link>
              <Link href="/how-it-works" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">How It Works</Link>
              <Link href="/languages" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Languages</Link>
              <Link href="/pricing" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Pricing</Link>
            </div>
          </div>

          {/* Tutors */}
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-4">For Tutors</p>
            <div className="space-y-3">
              <Link href="/become-tutor" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Become a Tutor</Link>
              <Link href="/about/fair-pay" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Fair Pay Promise</Link>
              <Link href="/community" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Community</Link>
              <Link href="/resources" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Teaching Resources</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-4">Company</p>
            <div className="space-y-3">
              <Link href="/about" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">About Us</Link>
              <Link href="/blog" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Blog</Link>
              <Link href="/careers" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Careers</Link>
              <Link href="/contact" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Contact</Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-4">Legal</p>
            <div className="space-y-3">
              <Link href="/privacy" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Terms of Service</Link>
              <Link href="/cookies" className="block text-sm text-gray-600 hover:text-gray-900 transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} FairLingua. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">Twitter</a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">LinkedIn</a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
