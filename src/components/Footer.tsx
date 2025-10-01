import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-4 space-y-4">
            <h3 className="text-2xl font-bold">
              VM<span className="text-success bg-success px-2 py-1 text-success-foreground rounded">PRIME</span>
            </h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Your trusted destination for premium watches. We curate the finest timepieces from around the world.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:bg-success hover:text-success-foreground">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-success hover:text-success-foreground">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-success hover:text-success-foreground">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-success hover:text-success-foreground">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <ul className="space-y-2">
                {["Home", "Shop", "About Us", "Contact", "FAQs"].map((link) => (
                  <li key={link}>
                    <Link 
                      to={`/${link.toLowerCase().replace(/\s+/g, '')}`} 
                      className="text-primary-foreground/80 hover:text-success transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Get in Touch */}
          <div className="lg:col-span-3">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3 hover:text-success transition-colors group">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/10 flex items-center justify-center group-hover:bg-success/20">
                    <Phone className="w-4 h-4 text-success" />
                  </div>
                  <span className="text-primary-foreground/80">+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3 hover:text-success transition-colors group">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/10 flex items-center justify-center group-hover:bg-success/20">
                    <Mail className="w-4 h-4 text-success" />
                  </div>
                  <span className="text-primary-foreground/80">support@vmprime.com</span>
                </div>
                <div className="flex items-start gap-3 hover:text-success transition-colors group">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/10 flex items-center justify-center group-hover:bg-success/20">
                    <MapPin className="w-4 h-4 text-success" />
                  </div>
                  <span className="text-primary-foreground/80 leading-tight">123 Watch Street, Mumbai, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="md:col-span-2 lg:col-span-3 h-[200px] rounded-lg overflow-hidden border border-primary-foreground/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.908225287523!2d72.82956147499733!3d19.02393255472712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce9aec56b2c9%3A0x7e44fec9b6e4363b!2sWest%20Mumbai!5e0!3m2!1sen!2sin!4v1695927456789!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="VM PRIME Store Location"
              className="grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2025 VMPRIME. All rights reserved. | Privacy Policy | Terms of Service | {" "}
            <a 
              href="/admin" 
              className="hover:text-success transition-colors duration-200 opacity-50 hover:opacity-100"
              title="Admin Access"
            >
              Admin
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;