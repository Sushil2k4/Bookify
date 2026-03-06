import React from 'react'
import Image from 'next/image'
import { Button } from './ui/button'

const Hero = () => {
  return (
    <section className="w-full min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12 bg-[#f8f4e9]">
      <div className="w-full max-w-7xl">
        {/* Main Beige Card */}
        <div className="bg-[#f3e4c7] rounded-3xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr,1fr,1fr] gap-8 p-8 lg:p-12 items-center">
            
            {/* Left Section - Text Content */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#212a3b] font-serif leading-tight">
                  Your Library
                </h1>
                <p className="text-base lg:text-lg text-[#3d485e] leading-relaxed max-w-md">
                  Bring your books to life with AI. Upload PDFs and chat with your content naturally using voice.
                </p>
              </div>
              
              <Button 
                size="lg" 
                className="bg-[#212a3b] hover:bg-[#3d485e] text-white rounded-full px-8 py-6 text-base font-medium shadow-md transition-all duration-300 hover:shadow-lg"
              >
                New Book
              </Button>
            </div>

            {/* Center Section - Illustration */}
            <div className="flex items-center justify-center lg:justify-start">
              <div className="relative w-full max-w-[280px] lg:max-w-[320px] aspect-square">
                <Image
                  src="/assets/hero-illustration.png"
                  alt="Vintage books and globe"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Right Section - Steps Card */}
            <div className="flex items-center justify-center lg:justify-end">
              <div className="bg-white rounded-2xl shadow-md p-6 lg:p-8 w-full max-w-[280px]">
                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#212a3b] text-white flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="text-sm font-semibold text-[#212a3b] mb-1">
                        Upload Your Book
                      </h3>
                      <p className="text-xs text-[#3d485e] leading-relaxed">
                        Add your PDF files to your personal library
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#212a3b] text-white flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="text-sm font-semibold text-[#212a3b] mb-1">
                        Ask Questions
                      </h3>
                      <p className="text-xs text-[#3d485e] leading-relaxed">
                        Chat naturally with your books using AI
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#212a3b] text-white flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="text-sm font-semibold text-[#212a3b] mb-1">
                        Learn Faster
                      </h3>
                      <p className="text-xs text-[#3d485e] leading-relaxed">
                        Get instant answers and insights
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
