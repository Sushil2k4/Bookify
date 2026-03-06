import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from './ui/button'


const Hero = () => {
  return (
    <section className="w-full px-4 pt-8 pb-12 bg-[#f8f4e9] mb-10 md:mb-16">
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Main Beige Card */}
        <div className="bg-[#f3e4c7] rounded-3xl shadow-lg overflow-visible">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 p-8 lg:p-16 items-stretch min-h-[500px]">
            
            {/* Left Section - Text Content */}
            <div className="flex flex-col justify-center space-y-8 lg:pr-4">
              <div className="space-y-5">
                <h1 className="text-5xl lg:text-6xl font-bold text-[#212a3b] font-serif leading-[1.1]">
                  Your Library
                </h1>
                <p className="text-base lg:text-lg text-[#3d485e] leading-relaxed">
                  Bring your books to life with AI. Upload PDFs and chat with your content naturally using voice.
                </p>
              </div>
              
              <div>
                <Link href="/books/new">
                  <Button 
                    size="lg" 
                    className="bg-[#212a3b] hover:bg-[#3d485e] text-white rounded-full px-10 py-6 h-auto text-base font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                  >
                    Add New Book
                  </Button>
                </Link>
              </div>
            </div>

            {/* Center Section - Illustration */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-[300px] aspect-square">
                <Image
                  src="/assets/hero-illustration.png"
                  alt="Vintage books and globe"
                  fill
                  className="object-contain drop-shadow-lg"
                  priority
                />
              </div>
            </div>

            {/* Right Section - Steps Card */}
            <div className="flex items-center justify-center lg:pl-4">
              <div className="bg-white rounded-2xl shadow-lg p-8 w-full h-fit">
                <div className="space-y-7">
                  {/* Step 1 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#212a3b] text-white flex items-center justify-center text-base font-bold">
                      1
                    </div>
                    <div className="flex-1 pt-0.5">
                      <h3 className="text-base font-bold text-[#212a3b] mb-1.5">
                        Upload Your Book
                      </h3>
                      <p className="text-sm text-[#3d485e] leading-relaxed">
                        Add your PDF files to your personal library
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#212a3b] text-white flex items-center justify-center text-base font-bold">
                      2
                    </div>
                    <div className="flex-1 pt-0.5">
                      <h3 className="text-base font-bold text-[#212a3b] mb-1.5">
                        Ask Questions
                      </h3>
                      <p className="text-sm text-[#3d485e] leading-relaxed">
                        Chat naturally with your books using AI
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#212a3b] text-white flex items-center justify-center text-base font-bold">
                      3
                    </div>
                    <div className="flex-1 pt-0.5">
                      <h3 className="text-base font-bold text-[#212a3b] mb-1.5">
                        Learn Faster
                      </h3>
                      <p className="text-sm text-[#3d485e] leading-relaxed">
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