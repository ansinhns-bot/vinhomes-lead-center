export const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // Khi chạy production, thay * bằng domain website đã triển khai.
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};
