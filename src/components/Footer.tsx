import { MapPin, Phone, Mail, Globe, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                TP
              </div>
              <span className="font-bold text-2xl tracking-tight">THÀNH PHÁT</span>
            </div>
            <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
              Công ty Cổ phần Đầu tư Công nghệ số Thành Phát tự hào là một trong những đơn vị tiên phong trong lĩnh vực chuyển đổi số và chuyển đổi xanh dành cho khối Chính phủ và doanh nghiệp tại Việt Nam.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-gray-800 pb-2">Liên Kết Nhanh</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-blue-400 transition-colors">Trang chủ</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-blue-400 transition-colors">Giới thiệu</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-blue-400 transition-colors">Lĩnh vực hoạt động</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-blue-400 transition-colors">Dự án tiêu biểu</a></li>
              <li><a href="#partners" className="text-gray-400 hover:text-blue-400 transition-colors">Đối tác</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-gray-800 pb-2">Thông Tin Liên Hệ</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  Tầng 4, số 53B, ngõ 259 Yên Hòa, Phường Yên Hòa, Thành phố Hà Nội, Việt Nam
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span className="text-gray-400">0933 117 393</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <a href="mailto:sales@thanhphat-group.com" className="text-gray-400 hover:text-blue-400 transition-colors">
                  sales@thanhphat-group.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <a href="https://thanhphat-group.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                  thanhphat-group.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Công ty Cổ phần Đầu tư Công nghệ số Thành Phát. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Điều khoản dịch vụ</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
