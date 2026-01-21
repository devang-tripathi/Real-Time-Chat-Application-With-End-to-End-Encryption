import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-75 animate-pulse"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center transform hover:rotate-6 transition-transform">
                  <span className="text-2xl">🔒</span>
                </div>
              </div>
              <div>
                <span className="text-2xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  E2EE Chat
                </span>
                <p className="text-xs text-gray-500 -mt-1">Secure Messaging</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">How It Works</a>
              <a href="#security" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Security</a>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="px-5 py-2.5 text-gray-700 hover:text-blue-600 font-semibold transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105 transform transition-all duration-200"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" style={{ animationDelay: '2s' }}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-full text-sm font-semibold text-blue-700 mb-8 hover:scale-105 transform transition-transform">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              End-to-End Encrypted • Your Privacy, Our Priority
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 bg-clip-text text-transparent">
                Chat with
              </span>
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent" style={{ backgroundSize: '200% auto', animation: 'gradient 3s linear infinite' }}>
                Complete Privacy
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Experience the future of secure messaging. Your conversations are encrypted end-to-end, 
              ensuring only you and your recipient can read them. <span className="font-semibold text-gray-800">Not even we can see your messages.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
              <Link
                to="/register"
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-lg font-bold rounded-2xl shadow-2xl shadow-purple-500/50 hover:shadow-3xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Start Chatting Free
                  <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 bg-white text-gray-800 text-lg font-bold rounded-2xl border-2 border-gray-200 hover:border-blue-300 hover:bg-gray-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Sign In
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-center">
              <div>
                <div className="text-3xl font-black text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Encrypted</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <div className="text-3xl font-black text-gray-900">Zero</div>
                <div className="text-sm text-gray-600">Knowledge</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <div className="text-3xl font-black text-gray-900">∞</div>
                <div className="text-sm text-gray-600">Privacy</div>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative max-w-6xl mx-auto mt-20">
            <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl border border-gray-100 p-1">
              <div className="bg-white rounded-3xl p-8 md:p-12">
                {/* Browser Chrome */}
                <div className="flex items-center space-x-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div className="flex-1"></div>
                  <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold flex items-center">
                    <span className="mr-2">🔒</span>
                    End-to-End Encrypted
                  </div>
                </div>

                {/* Chat Interface */}
                <div className="space-y-6">
                  {/* Message 1 */}
                  <div className="flex items-start space-x-4 animate-fade-in" style={{ animation: 'fade-in 0.6s ease-out' }}>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      A
                    </div>
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-2xl rounded-tl-none p-5 shadow-sm">
                        <p className="text-gray-800 font-medium">Hey! How's the project going? 🚀</p>
                        <p className="text-xs text-gray-500 mt-2 flex items-center">
                          <span className="mr-2">🔒</span>
                          Encrypted
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Message 2 */}
                  <div className="flex items-start space-x-4 justify-end" style={{ animation: 'fade-in 0.6s ease-out 0.2s both' }}>
                    <div className="flex-1 flex justify-end">
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl rounded-tr-none p-5 shadow-lg max-w-md">
                        <p className="text-white font-medium">Amazing! Just finished implementing end-to-end encryption. Everything is secure now! 🎉</p>
                        <p className="text-xs text-blue-100 mt-2 flex items-center justify-end">
                          <span className="mr-1">✓✓</span>
                          Delivered • 2:30 PM
                        </p>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      B
                    </div>
                  </div>

                  {/* Encryption Badge */}
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 py-4">
                    <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
                      <span>🔒</span>
                      <span className="font-semibold text-green-700">All messages are end-to-end encrypted</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-2xl transform rotate-12 animate-float hidden lg:block">
              <div className="h-full flex items-center justify-center text-white text-3xl">🔐</div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl shadow-2xl transform -rotate-12 animate-float-delay hidden lg:block">
              <div className="h-full flex items-center justify-center text-white text-3xl">⚡</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Why <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Choose Us</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built with cutting-edge encryption technology and designed for the privacy-conscious
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transform transition-transform">
                  <span className="text-3xl">🔐</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">Military-Grade Encryption</h3>
                <p className="text-gray-600 leading-relaxed">
                  Your messages are protected with X25519 key exchange and AES-GCM encryption. Even we can't read them.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-green-200 transform hover:-translate-y-2 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-blue-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transform transition-transform">
                  <span className="text-3xl">⚡</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">Lightning Fast</h3>
                <p className="text-gray-600 leading-relaxed">
                  Real-time messaging with instant delivery. See typing indicators and read receipts in real-time.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-purple-200 transform hover:-translate-y-2 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transform transition-transform">
                  <span className="text-3xl">🛡️</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">Zero-Knowledge</h3>
                <p className="text-gray-600 leading-relaxed">
                  Your private keys never leave your device. We have zero knowledge of your conversations.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transform transition-transform">
                  <span className="text-3xl">🚀</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">Modern Technology</h3>
                <p className="text-gray-600 leading-relaxed">
                  Built with React, Node.js, and WebSocket for optimal performance and user experience.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-pink-200 transform hover:-translate-y-2 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-100 to-red-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transform transition-transform">
                  <span className="text-3xl">💬</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">Beautiful Design</h3>
                <p className="text-gray-600 leading-relaxed">
                  Intuitive, modern interface that makes secure messaging a pleasure to use.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-indigo-200 transform hover:-translate-y-2 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transform transition-transform">
                  <span className="text-3xl">🌐</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">Cross-Platform</h3>
                <p className="text-gray-600 leading-relaxed">
                  Access your encrypted conversations from any device, anywhere, anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              How It <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Secure encryption in four simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200"></div>

            {[
              { num: '1', title: 'Create Account', desc: 'Sign up and generate your unique encryption keys', color: 'from-blue-500 to-blue-600' },
              { num: '2', title: 'Key Exchange', desc: 'Securely exchange keys with your contacts', color: 'from-green-500 to-green-600' },
              { num: '3', title: 'Encrypt', desc: 'Messages are encrypted before sending', color: 'from-purple-500 to-purple-600' },
              { num: '4', title: 'Decrypt', desc: 'Only the recipient can decrypt and read', color: 'from-pink-500 to-pink-600' },
            ].map((step, index) => (
              <div key={index} className="relative text-center group">
                <div className={`relative w-24 h-24 bg-gradient-to-br ${step.color} rounded-3xl flex items-center justify-center text-white text-3xl font-black mx-auto mb-6 shadow-2xl group-hover:scale-110 transform transition-all duration-300 z-10`}>
                  {step.num}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}></div>
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-32 px-6 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Your Privacy is <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Protected</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            We use industry-leading encryption standards. Your messages are encrypted on your device and can only be decrypted by the intended recipient.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-black mb-2">X25519 Key Exchange</h3>
              <p className="text-gray-300 text-sm">Secure key exchange protocol</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-black mb-2">AES-GCM Encryption</h3>
              <p className="text-gray-300 text-sm">Military-grade encryption</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="text-4xl mb-4">🔑</div>
              <h3 className="text-xl font-black mb-2">Local Key Storage</h3>
              <p className="text-gray-300 text-sm">Keys never leave your device</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            Ready to Chat Securely?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Join thousands of users who value their privacy. Get started in seconds, no credit card required.
          </p>
          <Link
            to="/register"
            className="inline-block px-10 py-5 bg-white text-blue-600 text-xl font-black rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 transform transition-all duration-300"
          >
            Get Started Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-xl">🔒</span>
              </div>
              <span className="text-xl font-black text-white">E2EE Chat</span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              <a href="#security" className="hover:text-white transition-colors">Security</a>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm">© 2024 E2EE Chat. All rights reserved.</p>
            <p className="text-xs text-gray-500 mt-2">Secure • Private • Encrypted</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-20px) rotate(12deg); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px) rotate(-12deg); }
          50% { transform: translateY(-20px) rotate(-12deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float-delay 3s ease-in-out infinite 1.5s;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-fade-in-delay {
          animation: fade-in 0.6s ease-out 0.2s both;
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
        @keyframes gradient {
          to { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
};

export default Landing;
