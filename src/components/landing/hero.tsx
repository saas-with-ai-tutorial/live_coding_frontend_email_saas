'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20 pb-28">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            🚀 New: AI-Powered Action Items
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                            Unify Your
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Communications</span>
                        </h1>

                        <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                            Connect all your messaging platforms in one place. Automatically convert important messages into actionable tasks and never miss a thing.
                        </p>

                        {/* Feature List */}
                        <div className="space-y-3">
                            {[
                                'Connect Gmail, Slack, WhatsApp & more',
                                'AI-powered task extraction',
                                'Centralized todo management',
                            ].map((feature, index) => (
                                <div key={index} className="flex items-center space-x-3">
                                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="text-gray-700">{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/dashboard">
                                <Button
                                    size="lg"
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl hover:shadow-2xl transition-all group"
                                >
                                    Get Started Free
                                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-2 border-gray-300 hover:border-gray-400"
                            >
                                Watch Demo
                            </Button>
                        </div>

                        {/* Social Proof */}
                        <div className="pt-8 border-t border-gray-200">
                            <p className="text-sm text-gray-500 mb-4">Trusted by teams worldwide</p>
                            <div className="flex items-center space-x-2">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <div
                                            key={i}
                                            className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 border-2 border-white"
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-600 ml-4">
                                    <strong className="text-gray-900">2,000+</strong> active users
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Image Placeholder */}
                    <div className="relative hidden lg:block">
                        <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 p-8 shadow-2xl">
                            {/* Dashboard Preview Mockup */}
                            <div className="h-full w-full rounded-xl bg-white shadow-lg p-6 flex items-center justify-center">
                                <div className="text-center space-y-4">
                                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
                                        <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                        </svg>
                                    </div>
                                    <p className="text-gray-500 text-sm">Dashboard Preview</p>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-xl p-3 border border-gray-100">
                                <div className="flex items-center space-x-2">
                                    <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-xs font-medium text-gray-700">Live Updates</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
