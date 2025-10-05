'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Shield, BarChart3, Globe, Bell, Brain } from 'lucide-react';

const features = [
    {
        icon: Brain,
        title: 'AI-Powered Insights',
        description: 'Automatically extract action items from your messages using advanced AI technology.',
        color: 'from-purple-500 to-pink-500',
    },
    {
        icon: Zap,
        title: 'Lightning Fast',
        description: 'Process thousands of messages in seconds with our optimized infrastructure.',
        color: 'from-yellow-500 to-orange-500',
    },
    {
        icon: Globe,
        title: 'Universal Integration',
        description: 'Connect with Gmail, Slack, WhatsApp, Telegram, and more communication platforms.',
        color: 'from-blue-500 to-cyan-500',
    },
    {
        icon: Bell,
        title: 'Smart Notifications',
        description: 'Get notified only about what matters with intelligent filtering and prioritization.',
        color: 'from-green-500 to-emerald-500',
    },
    {
        icon: Shield,
        title: 'Secure & Private',
        description: 'Your data is encrypted end-to-end. We never read or store your messages permanently.',
        color: 'from-red-500 to-rose-500',
    },
    {
        icon: BarChart3,
        title: 'Analytics Dashboard',
        description: 'Track your productivity with detailed insights and analytics about your tasks.',
        color: 'from-indigo-500 to-purple-500',
    },
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Everything you need to stay
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> organized</span>
                    </h2>
                    <p className="text-xl text-gray-600">
                        Powerful features designed to help you manage communications and tasks effortlessly
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <Card
                                key={index}
                                className="border-2 hover:border-gray-300 transition-all hover:shadow-lg group"
                            >
                                <CardHeader>
                                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <Icon className="h-6 w-6 text-white" />
                                    </div>
                                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base text-gray-600">
                                        {feature.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Stats Section */}
                <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-gray-200">
                    {[
                        { label: 'Messages Processed', value: '10M+' },
                        { label: 'Active Users', value: '2K+' },
                        { label: 'Integrations', value: '15+' },
                        { label: 'Tasks Created', value: '500K+' },
                    ].map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-600">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
