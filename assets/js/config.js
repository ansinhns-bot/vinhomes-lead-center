/* Chỉnh các thông tin liên hệ và tích hợp tại đây. Không đặt service_role key trong frontend. */
window.SITE_CONFIG = {
  brand: 'Nguyễn Tuấn Sinh',
  phoneDisplay: '0865 585 389',
  phoneTel: '0865585389',
  zaloUrl: 'https://zalo.me/0865585389',
  supabaseUrl: 'https://ltlujrldgozwcgetzlzs.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0bHVqcmxkZ296d2NnZXR6bHpzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwODg5MDYsImV4cCI6MjExMTY2NDkwNn0.yqpN2Pf2bslYuNbWwCC4msQdW-UxvRUYS-ITC-q8dTo',
  leadEndpoint: 'https://ltlujrldgozwcgetzlzs.supabase.co/functions/v1/lead-intake',
      turnstileSiteKey: '',
  projects: [
    {
      slug: 'ha-long-xanh',
      name: 'Vinhomes Hạ Long Xanh',
      place: 'Quảng Ninh',
      label: 'ĐÔ THỊ BIỂN',
      desc: 'Siêu đô thị phức hợp nghỉ dưỡng và sinh thái ven vịnh Hạ Long quy mô bậc nhất miền Bắc.',
      image: 'assets/images/ha-long-xanh.jpg',
      alt: 'Ảnh phối cảnh chính thức Vinhomes Hạ Long Xanh',
      priority: 'Ưu tiên tư vấn',
      specs: [
        ['Vị trí', 'Thị xã Quảng Yên & TP. Hạ Long, tỉnh Quảng Ninh'],
        ['Quy mô dự kiến', 'Khoảng 4.109 ha (Đô thị phức hợp đa chức năng)'],
        ['Dòng sản phẩm chính', 'Biệt thự đơn lập, song lập, liền kề, shophouse thương mại'],
        ['Tiện ích trọng điểm', 'Bến du thuyền, sân golf, công viên chủ đề VinWonders, biển hồ'],
        ['Trạng thái hiện tại', 'Đang cập nhật quy hoạch chi tiết & lộ trình triển khai']
      ],
      highlights: 'Hưởng lợi trực tiếp từ cao tốc Hạ Long – Hải Phòng, cầu Bạch Đằng và định hướng phát triển đô thị biển chuẩn quốc tế.'
    },
    {
      slug: 'hai-van-bay',
      name: 'Vinhomes Hải Vân Bay',
      place: 'Đà Nẵng',
      label: 'BẤT ĐỘNG SẢN BIỂN',
      desc: 'Tổ hợp đô thị nghỉ dưỡng ven vịnh dưới chân đèo Hải Vân với địa thế tựa sơn hướng hải.',
      image: 'assets/images/hai-van-bay.jpg',
      alt: 'Ảnh phối cảnh chính thức Vinhomes Hải Vân Bay',
      priority: 'Danh mục tư vấn',
      specs: [
        ['Vị trí', 'Phường Hòa Hiệp Bắc, Quận Liên Chiểu, TP. Đà Nẵng'],
        ['Quy mô dự kiến', 'Khoảng 512 ha (Khu phức hợp du lịch & đô thị nghỉ dưỡng)'],
        ['Dòng sản phẩm chính', 'Biệt thự biển, biệt thự đồi, shophouse thương mại dịch vụ'],
        ['Kết nối hạ tầng', 'Liền kề Cảng Liên Chiểu, trục cao tốc La Sơn – Túy Loan'],
        ['Trạng thái hiện tại', 'Đang theo dõi thông tin pháp lý & chính sách mở bán']
      ],
      highlights: 'Quỹ đất ven biển hiếm hoi tại cửa ngõ Tây Bắc Đà Nẵng, đón đầu làn sóng phát triển cảng biển và khu thương mại tự do.'
    },
    {
      slug: 'king-park',
      name: 'Vinhomes King Park',
      place: 'Bắc Ninh',
      label: 'ĐÔ THỊ',
      desc: 'Khu đô thị sinh thái hiện đại tại thủ phủ công nghiệp Bắc Ninh, đáp ứng chuẩn sống chuyên gia.',
      image: 'assets/images/king-park.jpg',
      alt: 'Ảnh phối cảnh chính thức Vinhomes King Park',
      priority: 'Danh mục tư vấn',
      specs: [
        ['Vị trí', 'Tỉnh Bắc Ninh (Kết nối trục Vành đai 4 vùng Thủ đô)'],
        ['Loại hình phát triển', 'Khu đô thị đồng bộ tiện ích, cảnh quan & thương mại'],
        ['Dòng sản phẩm chính', 'Nhà liền kề, shophouse kinh doanh, biệt thự sinh thái'],
        ['Hệ sinh thái tiện ích', 'Trường học Vinschool, phòng khám Vinmec, công viên trung tâm'],
        ['Trạng thái hiện tại', 'Đang cập nhật thông số phân khu & quỹ căn dự kiến']
      ],
      highlights: 'Tâm điểm thu hút nguồn cầu ở thực và cho thuê cao cấp từ đội ngũ chuyên gia, kỹ sư tại các khu công nghiệp lớn Bắc Ninh.'
    },
    {
      slug: 'global-gate',
      name: 'Vinhomes Phố Hiến',
      place: 'Hưng Yên',
      label: 'ĐÔ THỊ SINH THÁI',
      desc: 'Đô thị sinh thái văn hóa mới tại vùng đất Phố Hiến, mở rộng không gian phát triển phía Đông Nam Hà Nội.',
      image: 'assets/images/Pho-Hien.jpg',
      alt: 'Ảnh phối cảnh chính thức Vinhomes Phố Hiến',
      priority: 'Danh mục tư vấn',
      specs: [
        ['Vị trí', 'TP. Hưng Yên, tỉnh Hưng Yên'],
        ['Định hướng phát triển', 'Đô thị sinh thái, thương mại dịch vụ và không gian ở chuẩn Vinhomes'],
        ['Dòng sản phẩm chính', 'Biệt thự, nhà liền kề, nhà phố thương mại (shophouse)'],
        ['Kết nối giao thông', 'Kết nối thuận tiện tới Hà Nội qua trục cao tốc & các tuyến vành đai'],
        ['Trạng thái hiện tại', 'Đang cập nhật thông tin quy hoạch & mặt bằng chi tiết']
      ],
      highlights: 'Đón đầu hạ tầng giao thông kết nối vùng Đồng bằng sông Hồng với mức giá khởi điểm giàu dư địa tăng trưởng.'
    }
  ]
};
