"use client";
import Hero from "../components/iwd2025/Hero";
import Message from "../components/iwd2025/Message";
import MessageDanfo from "../components/iwd2025/MessageDanfo";
import MessageFooter from "../components/iwd2025/MessageFooter";
import StaffMessage from "../components/iwd2025/StaffMessage";

export default function Page() {
  return (
    <div>
      <Hero />
      <Message />
      <StaffMessage />
      <MessageDanfo />
      <MessageFooter />
    </div>
  );
}
