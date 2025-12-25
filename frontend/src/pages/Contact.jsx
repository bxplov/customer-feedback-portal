/**
 * Contact Page
 * 
 * Contact information and contact form
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7F7FA] to-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 
            className="text-3xl sm:text-4xl font-bold text-[#222222] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Get In Touch
          </h1>
          <p className="text-lg text-gray-600">
            We're here to help and answer any questions you might have
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#003399]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#003399]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#222222] mb-1">Email</h3>
                    <p className="text-gray-600">support@reliancefashionworld.com</p>
                    <p className="text-gray-600">feedback@reliancefashionworld.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FF7A00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#FF7A00]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#222222] mb-1">Phone</h3>
                    <p className="text-gray-600">Customer Care: 1800-123-4567</p>
                    <p className="text-gray-600">Toll Free (24/7)</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#003399]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#003399]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#222222] mb-1">Head Office</h3>
                    <p className="text-gray-600">
                      123 Fashion Street,<br />
                      Bandra West, Mumbai,<br />
                      Maharashtra - 400001, India
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FF7A00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="text-[#FF7A00]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#222222] mb-1">Business Hours</h3>
                    <p className="text-gray-600">Monday - Saturday: 10:00 AM - 9:00 PM</p>
                    <p className="text-gray-600">Sunday: 11:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Store Locations */}
            <Card className="bg-gradient-to-br from-[#003399] to-[#0044bb] text-white">
              <CardHeader>
                <CardTitle>Our Stores</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li>• Mumbai - Bandra, Andheri, Powai</li>
                  <li>• Delhi - Connaught Place, Saket, Rohini</li>
                  <li>• Bangalore - Koramangala, Whitefield, Indiranagar</li>
                  <li>• Hyderabad - Banjara Hills, Gachibowli</li>
                  <li>• Ahmedabad - SG Highway, Vastrapur</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="contact-name">Name *</Label>
                  <Input
                    id="contact-name"
                    data-testid="contact-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-email">Email *</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    data-testid="contact-email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-subject">Subject *</Label>
                  <Input
                    id="contact-subject"
                    data-testid="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-message">Message *</Label>
                  <Textarea
                    id="contact-message"
                    data-testid="contact-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    placeholder="Your message..."
                    rows={6}
                  />
                </div>

                <Button
                  type="submit"
                  data-testid="contact-submit-button"
                  disabled={isSubmitting}
                  className="w-full bg-[#FF7A00] hover:bg-[#e66d00] text-white py-6 rounded-full"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
