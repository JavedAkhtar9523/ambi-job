"use client";
import React, { useState, useEffect } from "react";
import {
  FileText,
  Link2,
  Briefcase,
  Share,
  Calendar,
  User,
  Award,
} from "lucide-react";

const JobPortalHero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: FileText,
      title: "Upload or Build From Scratch",
      description:
        "Import your existing resume or build from zero with AI-powered prompts and templates.",
      delay: "delay-100",
    },
    {
      icon: Link2,
      title: "Smart Resume Parser",
      description:
        "Our system auto-extracts your skills, experiences, and strengths — no manual formatting needed",
      delay: "delay-200",
    },
    {
      icon: Briefcase,
      title: "Instant Job Matching",
      description:
        "Our system auto-extracts your skills, experiences, and strengths — no manual formatting needed",
      delay: "delay-300",
    },
    {
      icon: Share,
      title: "Auto-Share to Recruiters",
      description:
        "Your resume is instantly shared with relevant HR teams from top companies — tailored to each role.",
      delay: "delay-400",
    },
    {
      icon: Calendar,
      title: "One-Click Interview Setup",
      description:
        "Schedule interviews instantly with smart slot suggestions and integrated chat notifications.",
      delay: "delay-500",
    },
    {
      icon: User,
      title: "Skills And Personality Assessment",
      description:
        "Take short tests built to reflect real work scenarios — both technical and behavioral.",
      delay: "delay-600",
    },
    {
      icon: Award,
      title: "Evaluation And Get Offered",
      description:
        "Get summarized feedback and recommendations. Receive your offer directly on the platform",
      delay: "delay-700",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Image and Content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            {/* Hero Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl transform rotate-3 opacity-20"></div>
              <div className="relative bg-white rounded-3xl p-2 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Team collaboration"
                  className="w-full h-80 object-cover rounded-2xl"
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-5">
              <div className="space-y-2">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
                  Build a Standout Profile.{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">
                    Get Matched Instantly. Land Your Next Role.
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Spreads connects job seekers and students to careers with
                  AI-matched jobs, verified employer signals, and smart resumes.
                </p>
              </div>

              <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-md font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center space-x-2">
                <span>Find Your Resume</span>
                <div className="transform group-hover:translate-x-1 transition-transform duration-300">
                  →
                </div>
              </button>
            </div>
          </div>

          {/* Right Side - Feature Cards */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            {/* Top Row - 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {features.slice(0, 3).map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={index}
                    className={`group bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-white/70 hover:shadow-xl hover:bg-white transition-all duration-300 transform hover:-translate-y-1 animate-fadeInUp ${feature.delay}`}
                  >
                    <div className="text-center space-y-3">
                      <div className="flex justify-center">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 mb-2 leading-tight">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-xs leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Middle Row - 2 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {features.slice(3, 5).map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={index + 3}
                    className={`group bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-white/70 hover:shadow-xl hover:bg-white transition-all duration-300 transform hover:-translate-y-1 animate-fadeInUp ${feature.delay}`}
                  >
                    <div className="text-center space-y-3">
                      <div className="flex justify-center">
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300 mb-2 leading-tight">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-xs leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Row - 2 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.slice(5, 7).map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={index + 5}
                    className={`group bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-white/70 hover:shadow-xl hover:bg-white transition-all duration-300 transform hover:-translate-y-1 animate-fadeInUp ${feature.delay}`}
                  >
                    <div className="text-center space-y-3">
                      <div className="flex justify-center">
                        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300 mb-2 leading-tight">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-xs leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        {/* <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-purple-200 rounded-full opacity-60 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-indigo-200 rounded-full opacity-40 animate-bounce delay-500"></div> */}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default JobPortalHero;
