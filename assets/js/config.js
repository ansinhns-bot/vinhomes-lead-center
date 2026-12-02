/* Chỉnh các thông tin liên hệ và tích hợp tại đây. Không đặt service_role key trong frontend. */
window.SITE_CONFIG = {
  brand: 'Nguyễn Tuấn Sinh',
  phoneDisplay: '0865 585 389',
  phoneTel: '0865585389',
  zaloUrl: 'https://zalo.me/0865585389',
  supabaseUrl: 'https://ltlujrldgozwcgetzlzs.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0bHVqcmxkZ296d2NnZXR6bHpzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwODg5MDYsImV4cCI6MjExMTY2NDkwNn0.yqpN2Pf2bslYuNbWwCC4msQdW-UxvRUYS-ITC-q8dTo',
  leadEndpoint: 'https://ltlujrldgozwcgetzlzs.supabase.co/functions/v1/lead-intake',
    turnstileSiteKey: '', // tùy chọn; cấu hình đồng thời secret ở Edge Function
  projects: [
    { slug:'ha-long-xanh', name:'Vinhomes Hạ Long Xanh', place:'Quảng Ninh', label:'ĐÔ THỊ BIỂN', desc:'Tìm hiểu quy hoạch, loại hình sản phẩm, thông tin giá và phương án tài chính theo từng nhu cầu.', image:'assets/images/ha-long-xanh.jpg', alt:'Ảnh phối cảnh chính thức Vinhomes Hạ Long Xanh', priority:'Ưu tiên tư vấn' },
    { slug:'hai-van-bay', name:'Vinhomes Hải Vân Bay', place:'Đà Nẵng', label:'BẤT ĐỘNG SẢN BIỂN', desc:'Tìm hiểu vị trí, phân khu, sản phẩm và các điều kiện giao dịch cần xác minh.', image:'assets/images/hai-van-bay.jpg', alt:'Ảnh phối cảnh chính thức Vinhomes Hải Vân Bay', priority:'Danh mục tư vấn' },
    { slug:'king-park', name:'Vinhomes King Park', place:'Bắc Ninh', label:'ĐÔ THỊ', desc:'Tra cứu thông tin dự án, loại hình sản phẩm và nhu cầu an cư hoặc đầu tư.', image:'assets/images/king-park.jpg', alt:'Ảnh phối cảnh chính thức Vinhomes King Park', priority:'Danh mục tư vấn' },
    { slug:'global-gate', name:'Vinhomes Phố Hiến', place:'Hưng Yên', label:'ĐÔ THỊ SINH THÁI', desc:'Tìm hiểu quy hoạch, dòng sản phẩm thấp tầng, chính sách bán hàng và bài toán dòng tiền.', image:'assets/images/Pho-Hien.jpg', alt:'Ảnh phối cảnh chính thức Vinhomes Phố Hiến', priority:'Danh mục tư vấn' }
  ]
};
