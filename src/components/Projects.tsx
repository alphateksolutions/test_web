import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Hệ thống màn hình LED Thư viện Quảng Ninh',
      client: 'Thư viện tỉnh Quảng Ninh',
      value: '1.4 Tỷ Đồng',
      desc: 'Cung cấp, lắp đặt hệ thống màn hình LED, card thu tín hiệu, bộ xử lý hình ảnh, máy tính điều khiển.',
      category: 'Phần cứng',
      image: 'https://images.unsplash.com/photo-1540317580384-e5d43867caa6?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Cung cấp thiết bị CNTT trường học & cơ quan',
      client: 'Trường TH Liên Mạc B, TH Đại Thịnh B, VP Quốc hội, FSI, T-Group',
      value: '18.6 Tỷ Đồng',
      desc: 'Cung cấp, lắp đặt máy tính để bàn, máy tính xách tay, máy in, máy scan.',
      category: 'Phần cứng',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1926&auto=format&fit=crop'
    },
    {
      title: 'Phần mềm truyền tin báo cháy & Đào tạo trực tuyến',
      client: 'FINT Việt Nam, Lasoong, Blue Tech',
      value: '25.6 Tỷ Đồng',
      desc: 'Phần mềm truyền tin báo cháy, Cổng thông tin bình chọn Hoa hậu, xây dựng đào tạo trực tuyến.',
      category: 'Phần mềm',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Dự án Số hoá tài liệu',
      client: 'Các bộ ban ngành, FSI, Vinabuy',
      value: '12.4 Tỷ Đồng',
      desc: 'Quét tài liệu, nhập liệu, tạo lập cơ sở dữ liệu.',
      category: 'Dịch vụ số hóa',
      image: 'https://images.unsplash.com/photo-1568225367111-4405249db0b3?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Hệ thống điện mặt trời mái nhà',
      client: 'Khách hàng khu vực Hưng Yên, Thanh Hóa',
      value: '32 Tỷ Đồng (5,800 kWp)',
      desc: 'Cung cấp, lắp đặt toàn bộ hệ thống điện mặt trời mái nhà.',
      category: 'Chuyển đổi xanh',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop'
    },
    {
      title: 'Thiết bị mạng & Ngoại vi',
      client: 'TBTECH, Điện lực 1, Truyền hình cáp quang VN',
      value: '7.6 Tỷ Đồng',
      desc: 'Cung cấp thiết bị chuyển mạch, router, tường lửa, wifi, cáp quang, cáp điện.',
      category: 'Hạ tầng viễn thông',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Dự Án Tiêu Biểu</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Những công trình và dự án nổi bật khẳng định năng lực và uy tín của Thành Phát.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600">
                  {project.category}
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{project.title}</h3>
                
                <div className="space-y-2 mb-4 flex-1">
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <p><span className="font-semibold text-gray-900">Khách hàng:</span> {project.client}</p>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <p><span className="font-semibold text-gray-900">Quy mô:</span> {project.value}</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-500 line-clamp-2">{project.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
