"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";
import { FormEvent, useState } from "react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Page Header */}
        <section className={styles.header}>
          <div className={`container ${styles.headerContainer}`}>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.title}
            >
              Get in <span className="text-gradient">Touch</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={styles.subtitle}
            >
              Start a conversation with our technology experts. We're ready to help you architect your digital future.
            </motion.p>
          </div>
        </section>

        <section className={`section ${styles.contactSection}`}>
          <div className={`container ${styles.contactGrid}`}>
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className={styles.contactInfo}
            >
              <h2>Contact Information</h2>
              <p className={styles.infoDesc}>
                Whether you're looking for a comprehensive AI solution, custom software development, or strategic consulting, our team is here to assist.
              </p>
              
              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3>Headquarters</h3>
                    <p>7, Kwara Drive, War College Estate<br />3rd Avenue, Gwarinpa Abuja</p>
                  </div>
                </div>
                
                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3>Email Us</h3>
                    <a href="mailto:info@mindtech.com.ng">info@mindtech.com.ng</a>
                  </div>
                </div>
                
                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3>Call Us</h3>
                    <a href="tel:+2348072222484">+234 807 222 2484</a>
                    <br />
                    <p className={styles.businessHours}>Mon-Fri, 9am - 6pm</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className={styles.formContainer}
            >
              <div className={styles.formCard}>
                <h3>Send us a Message</h3>
                
                {formStatus === "success" ? (
                  <div className={styles.successMessage}>
                    <div className={styles.successIcon}>✓</div>
                    <h4>Message Sent Successfully!</h4>
                    <p>Thank you for reaching out. One of our specialists will get back to you within 24 hours.</p>
                    <button 
                      onClick={() => setFormStatus("idle")}
                      className={styles.resetBtn}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className={styles.contactForm}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name">Full Name</label>
                      <input type="text" id="name" required placeholder="John Doe" />
                    </div>
                    
                    <div className={styles.formGroup}>
                      <label htmlFor="email">Email Address</label>
                      <input type="email" id="email" required placeholder="john@company.com" />
                    </div>
                    
                    <div className={styles.formGroup}>
                      <label htmlFor="interest">Service of Interest</label>
                      <select id="interest" required defaultValue="">
                        <option value="" disabled>Select a service</option>
                        <option value="ai">AI Solutions</option>
                        <option value="software">Software Development</option>
                        <option value="data">Data Analytics</option>
                        <option value="cyber">Cybersecurity</option>
                        <option value="training">Professional Training</option>
                        <option value="other">Other / General Inquiry</option>
                      </select>
                    </div>
                    
                    <div className={styles.formGroup}>
                      <label htmlFor="message">Message</label>
                      <textarea 
                        id="message" 
                        required 
                        placeholder="Tell us about your project or challenge..."
                        rows={5}
                      ></textarea>
                    </div>
                    
                    <button 
                      type="submit" 
                      className={styles.submitBtn}
                      disabled={formStatus === "submitting"}
                    >
                      {formStatus === "submitting" ? "Sending..." : "Send Message"} 
                      <Send size={18} />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
