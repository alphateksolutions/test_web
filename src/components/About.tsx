import { motion } from 'motion/react';
import { Target, Lightbulb, ShieldCheck, Users, Handshake } from 'lucide-react';

export default function About() {
  const coreValues = [
    { icon: <ShieldCheck className="w-8 h-8 text-blue-500" />, title: 'Uy Tín', desc: 'Cam kết chất lượng và tiến độ' },
    { icon: <Target className="w-8 h-8 text-blue-500" />, title: 'Chất Lượng', desc: 'Sản phẩm và dịch vụ tối ưu' },
    { icon: <Users className="w-8 h-8 text-blue-500" />, title: 'Trách Nhiệm', desc: 'Với khách hàng và cộng đồng' },
    { icon: <Lightbulb className="w-8 h-8 text-blue-500" />, title: 'Sáng Tạo', desc: 'Đổi mới không ngừng' },
    { icon: <Handshake className="w-8 h-8 text-blue-500" />, title: 'Hợp Tác', desc: 'Cùng nhau phát triển' },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Về Thành Phát</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Giới Thiệu</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Công ty Cổ phần Đầu tư Công nghệ số Thành Phát tự hào là một trong những đơn vị tiên phong trong lĩnh vực chuyển đổi số và chuyển đổi xanh dành cho khối Chính phủ và doanh nghiệp tại Việt Nam.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Với tầm nhìn trở thành đối tác chiến lược trong hành trình số hóa và phát triển bền vững, Thành Phát luôn đặt chất lượng – sáng tạo – uy tín làm nền tảng cho mọi hoạt động.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Sở hữu đội ngũ nhân sự chuyên nghiệp, năng động, nhiệt huyết và giàu kinh nghiệm, chúng tôi không ngừng nỗ lực nghiên cứu, đổi mới và ứng dụng những công nghệ tiên tiến nhất vào thực tiễn.
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                alt="Team working"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-blue-600 text-white p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold mb-2">2015</p>
              <p className="text-blue-100 font-medium">Năm thành lập</p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <motion.div
            className="bg-gray-50 p-10 rounded-3xl border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Tầm Nhìn</h3>
            <p className="text-gray-600 leading-relaxed">
              Trở thành tập đoàn công nghệ cạnh tranh khu vực, lấy đổi mới sáng tạo và chuyển đổi số làm nền tảng. Xây dựng hệ sinh thái công nghệ kết nối kỹ thuật – năng lượng – hạ tầng để thúc đẩy tăng trưởng bền vững, mang lại giá trị lâu dài cho khách hàng và cộng đồng.
            </p>
          </motion.div>

          <motion.div
            className="bg-blue-600 p-10 rounded-3xl text-white shadow-xl shadow-blue-600/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Sứ Mệnh</h3>
            <p className="text-blue-50 leading-relaxed">
              Cam kết cung cấp giải pháp công nghệ tối ưu, đảm bảo chất lượng – an toàn – bền vững, đồng thời đóng góp cho môi trường và cộng đồng. Tạo dựng môi trường làm việc chuyên nghiệp, sáng tạo và đề cao trách nhiệm, đạo đức và tuân thủ pháp luật trong mọi hoạt động.
            </p>
          </motion.div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">Giá Trị Cốt Lõi</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  {value.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-sm text-gray-500">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
