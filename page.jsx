export default function FAQPage() {
  const faqs = [
    {
      question: "How do I book a meeting?",
      answer:
        "You can book a meeting by selecting a date, choosing an available time slot, filling in your details, and confirming the booking through the booking form.",
      category: "Booking & Scheduling",
    },
    {
      question: "Can I reschedule or cancel my meeting?",
      answer:
        "Yes. You can reschedule or cancel by contacting the admin using the email you received in your confirmation message.",
      category: "Booking & Scheduling",
    },
    {
      question: "Do I need an account to book?",
      answer:
        "No, you can book without creating an account — just provide your name, email, and meeting type.",
      category: "Booking & Scheduling",
    },
    {
      question: "Why are some days unavailable?",
      answer:
        "Unavailable days mean the admin has not set slots for those dates, or the admin has added a holiday exception.",
      category: "Availability & Time Slots",
    },
    {
      question: "How are the available slots created?",
      answer:
        "Slots are generated based on the admin’s weekly schedule (e.g., Monday 9 AM–5 PM) and meeting duration (30, 60, or 120 minutes).",
      category: "Availability & Time Slots",
    },
    {
      question: "What if no slots appear for my chosen date?",
      answer: "This means all slots are booked, or that day has been marked unavailable.",
      category: "Availability & Time Slots",
    },
    {
      question: "What do the meeting types mean?",
      answer:
        "Each type represents the purpose of the meeting — Consultation, Product Demo, or Support. Choose the one that best matches your need.",
      category: "Meeting Types",
    },
    {
      question: "Can I change the meeting type later?",
      answer:
        "Yes, you can contact the admin to update your meeting type before your scheduled time.",
      category: "Meeting Types",
    },
    {
      question: "I didn’t receive my OTP or email. What should I do?",
      answer:
        "Check your spam folder. If it’s not there, try again or wait a few minutes — some mail services take longer.",
      category: "Email Verification & Notifications",
    },
    {
      question: "Will I receive a confirmation email?",
      answer: "Yes, after booking you’ll receive a confirmation with meeting details.",
      category: "Email Verification & Notifications",
    },
    {
      question: "Is my email stored securely?",
      answer:
        "Yes, your email is only used for booking and communication. It is never shared with third parties.",
      category: "Email Verification & Notifications",
    },
    {
      question: "The booking page is not showing available slots. What should I do?",
      answer:
        "Try refreshing the page. If the issue continues, it may be due to scheduling changes by the admin.",
      category: "Technical Issues",
    },
    {
      question: "I submitted the form but nothing happened. Why?",
      answer:
        "This usually happens when required fields are empty or the server rejected the request. Please check your details and try again.",
      category: "Technical Issues",
    },
    {
      question: "Why does the booking time get rejected?",
      answer:
        "The time is automatically validated to ensure it matches the admin’s availability and is not already booked.",
      category: "Technical Issues",
    },
  ];

  const groupedFaqs = faqs.reduce((acc, faq) => {
    const category = faq.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(faq);
    return acc;
  }, {});

  return (
    <div className="max-w-3xl mx-auto py-12 px-6 bg-[#f3f6fb] rounded-2xl border border-[#091d3e]/20 shadow-lg">
      <h1 className="text-4xl font-bold mb-8 text-center text-[#091d3e]">Frequently Asked Questions</h1>

      <div className="space-y-10">
        {Object.entries(groupedFaqs).map(([category, faqsInCategory], idx) => (
          <div key={idx}>
            <h2 className="text-2xl font-bold mb-4 text-[#091d3e] border-b-2 border-[#091d3e] pb-1">{category}</h2>
            <div className="space-y-6">
              {faqsInCategory.map((faq, index) => (
                <div
                  key={index}
                  className="border border-[#091d3e] p-6 rounded-xl bg-white shadow-sm hover:shadow-md hover:bg-[#091d3e]/5 transition"
                >
                  <h3 className="text-xl font-semibold text-[#091d3e]">{faq.question}</h3>
                  <p className="text-[#091d3e]/80 mt-3">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a href="/contact" className="inline-block bg-[#091d3e] text-white px-6 py-3 rounded-xl shadow-md hover:bg-[#0b234a] transition font-medium">
          Contact Support
        </a>
      </div>
    </div>
  );
}
