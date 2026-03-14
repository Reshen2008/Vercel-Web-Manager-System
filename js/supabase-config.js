// supabase library එකෙන් createClient කියන function එක ගන්නවා
const { createClient } = supabase;

const _supabaseUrl = 'https://yifadbbaxjtdizwtguai.supabase.co'; 
const _supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlpZmFkYmJheGp0ZGl6d3RndWFpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzMzk3MzksImV4cCI6MjA4ODkxNTczOX0.AXSzY4WrJabtqerEl4b_k8iOdiDXgR-Jvp0cz83DwI8';

// දැන් client එක create කරලා "_supabase" කියන නමට දානවා (පැටලෙන්නේ නැති වෙන්න)
const _supabase = createClient(_supabaseUrl, _supabaseKey);