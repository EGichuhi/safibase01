import { useState } from "react";

const ContactForm = () => {
  // State to store form input values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent page refresh

    try {
      const response = await fetch("https://tight-pine-7611website-inquiry-handler.ewgichuh.workers.dev/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          to_email: "hello@safibase.ca",
          recipient_email: "hello@safibase.ca",
          reply_to: formData.email,
        }),
      });
      if (!response.ok) throw new Error(`Message delivery failed: ${response.status}`);
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Message delivery failed:", error);
      alert("Failed to send message. Please email hello@safibase.ca.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name Input */}
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full p-2 border rounded-md"
        required
      />

      {/* Email Input */}
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        className="w-full p-2 border rounded-md"
        required
      />

      {/* Message Input */}
      <textarea
        name="message"
        placeholder="Your Message"
        value={formData.message}
        onChange={handleChange}
        className="w-full p-2 border rounded-md"
        required
      ></textarea>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-amber-700 text-white py-2 px-4 rounded-md transition-all duration-300 hover:bg-amber-600 hover:scale-[1.02] active:scale-95"
      >
        Send Message
      </button>
      <p className="text-sm text-gray-600">
        Or email <a href="mailto:hello@safibase.ca">hello@safibase.ca</a>
      </p>
    </form>
  );
};

export default ContactForm;

