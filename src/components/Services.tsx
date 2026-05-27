import { motion } from 'motion/react';
import { MonitorSmartphone, Server, Shield, Database, Sun, BatteryCharging, Wind, Lightbulb, Zap } from 'lucide-react';

export default function Services() {
  const digitalServices = [
    { icon: <MonitorSmartphone className="w-6 h-6 text-blue-600" />, title: 'Thiết kế tích hợp hệ thống', desc: 'Điều khiển tòa nhà, cơ điện, hạ tầng truyền dẫn, an ninh, bảo mật an toàn thông tin, trung tâm dữ liệu.' },
    { icon: <Server className="w-6 h-6 text-blue-600" />, title: 'Giải pháp phần cứng & phần mềm', desc: 'Cung cấp giải pháp phần cứng phần mềm mô hình B2G, B2B.' },
    { icon: <Shield className="w-6 h-6 text-blue-600" />, title: 'Hạ tầng viễn thông', desc: 'Cung cấp hạ tầng viễn thông có dây (quang, LAN) và không dây (wifi, 4G/5G).' },
    { icon: <Database className="w-6 h-6 text-blue-600" />, title: 'Dịch vụ kết nối', desc: 'Ứng dụng công nghệ cung cấp dịch vụ kết nối cho thuê bao mô hình B2C.' },
    { icon: <Database className="w-6 h-6 text-blue-600" />, title: 'Tư vấn & Số hóa', desc: 'Tư vấn đầu tư hạ tầng BoT thông tin và Số hoá tài liệu.' },
  ];

  const greenServices = [
    { icon: <Sun className="w-6 h-6 text-emerald-600" />, title: 'Hệ thống điện mặt trời', desc: 'Tư vấn, thiết kế, thi công và vận hành hệ thống điện mặt trời áp mái và mặt đất.' },
    { icon: <BatteryCharging className="w-6 h-6 text-emerald-600" />, title: 'Hạ tầng pin lưu trữ', desc: 'Cung cấp giải pháp lưu trữ năng lượng hiệu quả, an toàn và bền bỉ.' },
    { icon: <Wind className="w-6 h-6 text-emerald-600" />, title: 'Hệ thống điều hòa & khí lạnh', desc: 'Giải pháp làm mát tiết kiệm năng lượng cho các công trình công nghiệp và dân dụng.' },
    { icon: <Lightbulb className="w-6 h-6 text-emerald-600" />, title: 'Hệ thống chiếu sáng thông minh', desc: 'Tối ưu hóa chiếu sáng, tự động hóa và tiết kiệm điện năng.' },
    { icon: <Zap className="w-6 h-6 text-emerald-600" />, title: 'Hệ thống tiết kiệm điện năng', desc: 'Đánh giá và triển khai các giải pháp giảm thiểu tiêu thụ điện năng tổng thể.' },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Lĩnh Vực Hoạt Động</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Chúng tôi cung cấp các giải pháp công nghệ toàn diện, đáp ứng đa dạng nhu cầu của khách hàng trong hai lĩnh vực mũi nhọn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Digital Transformation */}
          <motion.div
            className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                <MonitorSmartphone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Chuyển Đổi Số</h3>
            </div>
            
            <div className="space-y-6">
              {digitalServices.map((service, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      {service.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{service.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Green Transformation */}
          <motion.div
            className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
            
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
                <Sun className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Chuyển Đổi Xanh</h3>
            </div>
            
            <div className="space-y-6 relative z-10">
              {greenServices.map((service, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center">
                      {service.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{service.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
