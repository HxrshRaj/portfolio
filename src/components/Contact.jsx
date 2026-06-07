import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const Contact = () => {
  const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_wyopf2f",
      "template_e4h24ps",
      form.current,
      "TcuIBYCJD_bQp-wI1"
    )
    .then(
      () => {
        alert("Message sent successfully!");
        form.current.reset();
      },
      (error) => {
        alert("Failed to send message.");
        console.log(error);
      }
    );
};
  return (
    <section
      id="contact"
      className="bg-[#0a0a0a] text-white py-28 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Text */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none overflow-hidden">
        <h1 className="text-[22vw] font-black text-white/[0.03] select-none">
          CONTACT
        </h1>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="border border-white/20 px-5 py-2 rounded-full text-sm">
            Let's Connect
          </span>

          <h2 className="text-4xl md:text-6xl font-black mt-8 max-w-4xl">
            Interested in AI,
            <span className="text-[#ff2a2a]"> Data Engineering </span>
            or Building Something Impactful?
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl text-lg">
            Whether it's research, internships, collaborations,
            hackathons, or innovative projects, I'm always open
            to meaningful conversations and opportunities.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mt-20">
                       {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">
                Contact Information
              </h3>

              <div className="space-y-5">

                <div>
                  <p className="text-gray-500 text-sm mb-1">
                    Email
                  </p>
                  <p className="font-medium">
                    harshraj@srmap.edu.in
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm mb-1">
                    Location
                  </p>
                  <p className="font-medium">
                    Andhra Pradesh, India
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm mb-1">
                    Education
                  </p>
                  <p className="font-medium">
                    B.Tech CSE, SRM University AP
                  </p>
                </div>

              </div>
            </div>

            <div className="bg-[#141414] border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">
                Profiles
              </h3>

              <div className="flex flex-col gap-4">

                <a
                  href="https://github.com/HxrshRaj"
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-xl border border-white/10 hover:border-[#ff2a2a] transition"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/harsh-raj-7a26ab314/"
                  className="px-5 py-3 rounded-xl border border-white/10 hover:border-[#ff2a2a] transition"
                >
                  LinkedIn
                </a>

                <a
                  href="https://drive.google.com/file/d/12laHOdVXL5-zwTnfpb9fdNdeEcYTkgRq/view?usp=sharing"
                  className="px-5 py-3 rounded-xl border border-white/10 hover:border-[#ff2a2a] transition"
                >
                  Download Resume
                </a>

              </div>
            </div>
          </motion.div>
                       {/* Right Side Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#141414] border border-white/10 rounded-3xl p-8 md:p-10"
          >
            <h3 className="text-2xl font-bold mb-8">
              Send a Message
            </h3>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-6"
            >

              <div>
                <input
  type="text"
  name="name"
  placeholder="Your Name"
  required
  className="w-full bg-[#1d1d1d] border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#ff2a2a] transition"
/>
              </div>

              <div>
                <input
  type="email"
  name="email"
  placeholder="Your Email"
  required
  className="w-full bg-[#1d1d1d] border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#ff2a2a] transition"
/>
              </div>

              <div>
                <input
  type="text"
  name="title"
  placeholder="Subject"
  required
  className="w-full bg-[#1d1d1d] border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#ff2a2a] transition"
/>
              </div>

              <div>
                <textarea
  rows="6"
  name="message"
  placeholder="Your Message"
  required
  className="w-full bg-[#1d1d1d] border border-white/10 rounded-xl px-5 py-4 resize-none focus:outline-none focus:border-[#ff2a2a] transition"
></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#ff2a2a] hover:bg-red-600 text-white font-bold py-4 rounded-xl transition duration-300"
              >
                Send Message
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;