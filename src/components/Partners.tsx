import { motion } from 'motion/react';

export default function Partners() {
  const partners = [
    { name: 'Huawei', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Huawei.svg/1200px-Huawei.svg.png' },
    { name: 'Cisco', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Cisco_logo_blue_2016.svg/1200px-Cisco_logo_blue_2016.svg.png' },
    { name: 'Dell', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dell_logo_2016.svg/1200px-Dell_logo_2016.svg.png' },
    { name: 'ZTE', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/ZTE_logo.svg/1200px-ZTE_logo.svg.png' },
    { name: 'Jinko Solar', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/JinkoSolar_logo.svg/1200px-JinkoSolar_logo.svg.png' },
    { name: 'TC Group', logo: 'https://thanhcong.vn/wp-content/uploads/2021/04/logo-tc-group.png' },
  ];

  return (
    <section id="partners" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Đối Tác Tiêu Biểu</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Chúng tôi tự hào đồng hành cùng các tập đoàn công nghệ hàng đầu thế giới và Việt Nam.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              className="w-full h-24 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300 hover:shadow-md"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
