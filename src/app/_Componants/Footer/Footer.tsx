import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white text-slate-900 mt-20 border-t">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="bg-slate-900 text-white px-2 py-1 rounded">B</span>
              Bakr-Store
            </h3>
            <p className="text-gray-600 mb-4">
              Your one-stop shop for all your needs. Quality products at affordable prices with fast delivery.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-600 hover:text-blue-600 transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-slate-600 hover:text-pink-600 transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-slate-600 hover:text-blue-400 transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-600 hover:text-red-600 transition">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-slate-900 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-600 hover:text-slate-900 transition">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-600 hover:text-slate-900 transition">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/brands" className="text-gray-600 hover:text-slate-900 transition">
                  Brands
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/cart" className="text-gray-600 hover:text-slate-900 transition">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-gray-600 hover:text-slate-900 transition">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-600 hover:text-slate-900 transition">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-gray-600 hover:text-slate-900 transition">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-600">
                <MapPin size={18} />
                <span>123 Main Street, Cairo, Egypt</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <Phone size={18} />
                <span>+20 123 456 7890</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <Mail size={18} />
                <span>info@bakr-store.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <p className="text-gray-500 text-sm">
              © 2024 Bakr-Store. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-gray-500">
              <a href="#" className="hover:text-slate-900 transition">Privacy Policy</a>
              <a href="#" className="hover:text-slate-900 transition">Terms & Conditions</a>
              <a href="#" className="hover:text-slate-900 transition">FAQ</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
