import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">संपर्क माहिती</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                <p className="text-sm">
                  नांदगाव ग्रामपंचायत कार्यालय
                  <br />
                  तालुका: कराड, जिल्हा: सातारा
                  <br />
                  महाराष्ट्र - ४१५५०१
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">+91 2162 234567</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">nandgaon.gp@maharashtra.gov.in</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 flex-shrink-0 mt-1" />
                <p className="text-sm">
                  सोमवार - शुक्रवार
                  <br />
                  सकाळी १० ते संध्याकाळी ५
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">त्वरित दुवे</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm hover:text-white transition-colors"
                >
                  आमच्याबद्दल
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm hover:text-white transition-colors"
                >
                  सेवा
                </Link>
              </li>
              <li>
                <Link
                  href="/schemes"
                  className="text-sm hover:text-white transition-colors"
                >
                  योजना
                </Link>
              </li>
              <li>
                <Link
                  href="/transparency"
                  className="text-sm hover:text-white transition-colors"
                >
                  पारदर्शकता
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm hover:text-white transition-colors"
                >
                  संपर्क
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">
              महत्त्वाचे दुवे
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.maharashtra.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  महाराष्ट्र शासन
                </a>
              </li>
              <li>
                <a
                  href="https://rural.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  ग्रामीण विकास मंत्रालय
                </a>
              </li>
              <li>
                <a
                  href="https://nrega.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  मनरेगा
                </a>
              </li>
              <li>
                <a
                  href="https://pmayg.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  प्रधानमंत्री आवास योजना
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6 text-center">
          <p className="text-sm mb-2">
            © २०२५ नांदगाव ग्रामपंचायत. सर्व हक्क राखीव.
          </p>
          <p className="text-xs text-slate-400">
            Powered by
            <a
            // href="https://www.mindstrix.com"
            // target="_blank"
            //rel="noopener noreferrer"
            >
              <img
              //  src="/MindstriX-logo.png"
              //  alt="MindstriX Technologies"
              //  className="h-6 inline ml-2 cursor-pointer"
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
