import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href =
      "mailto:support@movieapp.com?subject=Contact%20Request&body=Hello%2C%20I%20would%20like%20to%20get%20in%20touch!";
  };

  return (
    <div className="min-h-screen w-full bg-gray-950 text-gray-100 px-6 py-12 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10"
      >
        {/* Left Section */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold">Get in Touch</h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            We'd love to hear from you! Whether you have a question about features,
            feedback, or anything else, our team is ready to answer all your questions.
          </p>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Mail className="w-6 h-6 text-blue-400" />
              <span className="text-gray-300">support@movieapp.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-6 h-6 text-green-400" />
              <span className="text-gray-300">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="w-6 h-6 text-red-400" />
              <span className="text-gray-300">123 Movie Lane, Hollywood, CA</span>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <motion.form
          whileHover={{ scale: 1.01 }}
          onSubmit={handleSubmit}
          className="bg-gray-900/70 p-8 rounded-2xl shadow-lg space-y-5"
        >
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Message</label>
            <textarea
              rows="5"
              placeholder="Your message..."
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-400"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition"
          >
            Send Message
          </button>
        </motion.form>
      </motion.div>
    </div>
  );
}
