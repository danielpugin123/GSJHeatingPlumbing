await fetch("https://keodnetocedimfccnedo.supabase.co/rest/v1/form_submissions", {
  method: "POST",
  headers: {
    "apikey": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtlb2RuZXRvY2VkaW1mY2NuZWRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI4MzYzMDEsImV4cCI6MjA2ODQxMjMwMX0.GFXLp8Bf34QfMizS_2-kQngZ0JGqoFYk4DpIf_GIGbM",
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtlb2RuZXRvY2VkaW1mY2NuZWRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI4MzYzMDEsImV4cCI6MjA2ODQxMjMwMX0.GFXLp8Bf34QfMizS_2-kQngZ0JGqoFYk4DpIf_GIGbM",
    "Content-Type": "application/json",
    "Prefer": "return=minimal"
  },
  body: JSON.stringify({
    full_name: "Test Name",
    email: "test@example.com",
    phone: "07712345678",
    service_required: "Boiler Repair",
    property_address: "123 Test Street",
    message: "This is a test message"
  })
});