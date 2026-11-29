import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { IconBrandGithub, IconBrandLinkedin, IconBrandFacebook, IconMail, IconArrowUpRight, IconCopy, IconCheck } from "@tabler/icons-react";
import emailjs from '@emailjs/browser';
import { ScrollReveal } from "./ui/ScrollReveal";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const form = e.currentTarget;
    const formData = new FormData(form);

    // EmailJS configuration 
    const serviceId = 'service_x248zmc'; 
    const templateId = 'template_r5hihjl'; 
    const publicKey = 'ORgS-SLRSzbNw24c8';

    const templateParams = {
      from_name: `${formData.get('firstname')} ${formData.get('lastname')}`,
      reply_to: formData.get('email'),
      message: `Subject: ${formData.get('subject')}\n\nFrom: ${formData.get('email')}\n\n${formData.get('message')}`,
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      setSubmitStatus('success');
      form.reset();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Failed to send email:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black py-20 px-4" id="contact">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get In Touch
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Have a project in mind or just want to chat? Feel free to reach out!
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="shadow-input rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-neutral-800 p-8">
              <h3 className="text-2xl font-bold text-white mb-2">
                Send me a message
              </h3>
              <p className="text-neutral-400 text-sm mb-8">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-4 flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
                <LabelInputContainer>
                  <Label htmlFor="firstname">First name</Label>
                  <Input id="firstname" name="firstname" placeholder="John" type="text" required />
                </LabelInputContainer>
                <LabelInputContainer>
                  <Label htmlFor="lastname">Last name</Label>
                  <Input id="lastname" name="lastname" placeholder="Doe" type="text" required />
                </LabelInputContainer>
              </div>

              <LabelInputContainer className="mb-4">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  type="email"
                  required
                />
              </LabelInputContainer>

              <LabelInputContainer className="mb-4">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Project Discussion"
                  type="text"
                  required
                />
              </LabelInputContainer>

              <LabelInputContainer className="mb-6">
                <Label htmlFor="message">Message</Label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={7}
                  required
                  className={cn(
                    "shadow-input flex w-full rounded-md border-none bg-gray-50 px-3 py-2 text-sm text-black transition duration-400 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-neutral-400 focus-visible:ring-[2px] focus-visible:ring-neutral-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-white dark:shadow-[0px_0px_1px_1px_#404040] dark:focus-visible:ring-neutral-600 resize-none"
                  )}
                />
              </LabelInputContainer>

              {submitStatus === 'success' && (
                <div className="mb-4 rounded-lg bg-green-500/10 border border-green-500/20 p-3 text-sm text-green-400">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400">
                  ✗ Failed to send message. Please try again or email me directly.
                </div>
              )}

              <button
                className="group/btn relative block h-12 w-full rounded-md bg-gradient-to-br from-blue-600 to-blue-700 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Sent! ✓' : 'Send Message'}
                <BottomGradient />
              </button>
            </form>
          </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="flex flex-col justify-center space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  Let's Connect
                </h3>
                <p className="text-neutral-400 mb-8">
                  I'm always open to discussing new projects, creative ideas, or
                  opportunities to be part of your visions. Feel free to reach out
                  through any of these channels.
                </p>
              </div>

            {/* Social Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SocialLink
                icon={<IconMail className="h-5 w-5" />}
                label="Email"
                action="tisoydemaano13@gmail.com"
                href="mailto:tisoydemaano13@gmail.com"
                copyValue="tisoydemaano13@gmail.com"
              />
              <SocialLink
                icon={<IconBrandGithub className="h-5 w-5" />}
                label="GitHub"
                action="See my code"
                href="https://github.com/tisoy26"
              />
              <SocialLink
                icon={<IconBrandLinkedin className="h-5 w-5" />}
                label="LinkedIn"
                action="Connect with me"
                href="https://www.linkedin.com/in/joseph-dave-dema-ano-a4bb942ab"
              />
              <SocialLink
                icon={<IconBrandFacebook className="h-5 w-5" />}
                label="Facebook"
                action="Say hello"
                href="https://www.facebook.com/josephdave.demaano.5"
              />
            </div>

            {/* Availability Badge */}
            <div className="mt-8 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <h4 className="text-white font-semibold">Available for Work</h4>
              </div>
              <p className="text-neutral-400 text-sm">
                Currently available for freelance projects and full-time opportunities.
              </p>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};

const SocialLink = ({
  icon,
  label,
  action,
  href,
  copyValue,
}: {
  icon: React.ReactNode;
  label: string;
  action: string;
  href: string;
  copyValue?: string;
}) => {
  const [copied, setCopied] = useState(false);
  const external = href.startsWith("http");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue!);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (e.g. insecure context): the address is still visible to select by hand
    }
  };

  return (
    // Copy button sits beside the link, not inside it: a button can't be nested in an <a>
    <div className="group relative">
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        aria-label={`${label}: ${action}`}
        className="flex h-full flex-col gap-4 rounded-xl border border-neutral-800 bg-zinc-900/30 p-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-neutral-600 group-hover:bg-zinc-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600/20 to-purple-600/20 text-blue-400 transition-all group-hover:from-blue-600/40 group-hover:to-purple-600/40 group-hover:text-white">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">{label}</p>
          <p className="truncate text-xs text-neutral-500 group-hover:text-neutral-300 transition-colors">{action}</p>
        </div>
      </a>
      {copyValue ? (
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Email copied" : "Copy email address"}
          title={copied ? "Copied!" : "Copy"}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border-0 bg-transparent p-0 text-neutral-500 transition-all hover:bg-white/10 hover:text-white group-hover:-translate-y-0.5 focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {copied ? <IconCheck className="h-4 w-4 shrink-0 text-green-400" /> : <IconCopy className="h-4 w-4 shrink-0" />}
        </button>
      ) : (
        <IconArrowUpRight className="pointer-events-none absolute right-4 top-6 h-4 w-4 text-neutral-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-1 group-hover:text-white" />
      )}
      <span aria-live="polite" className="sr-only">{copied ? "Email copied to clipboard" : ""}</span>
    </div>
  );
};
