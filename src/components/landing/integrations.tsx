'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const integrations = [
    {
        name: 'Gmail',
        description: 'Email',
        color: 'bg-red-100 text-red-700',
        logo: '📧',
    },
    {
        name: 'Slack',
        description: 'Team Chat',
        color: 'bg-purple-100 text-purple-700',
        logo: '💬',
    },
    {
        name: 'WhatsApp',
        description: 'Messaging',
        color: 'bg-green-100 text-green-700',
        logo: '📱',
    },
    {
        name: 'Outlook',
        description: 'Email',
        color: 'bg-blue-100 text-blue-700',
        logo: '📮',
    },
    {
        name: 'Telegram',
        description: 'Messaging',
        color: 'bg-cyan-100 text-cyan-700',
        logo: '✈️',
    },
    {
        name: 'Discord',
        description: 'Community',
        color: 'bg-indigo-100 text-indigo-700',
        logo: '🎮',
    },
    {
        name: 'Microsoft Teams',
        description: 'Collaboration',
        color: 'bg-violet-100 text-violet-700',
        logo: '👥',
    },
    {
        name: 'LinkedIn',
        description: 'Professional',
        color: 'bg-blue-100 text-blue-700',
        logo: '💼',
    },
];

export function Integrations() {
    return (
        <section id="integrations" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <Badge variant="secondary" className="mb-4">
                        Integrations
                    </Badge>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Connect all your
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> favorite tools</span>
                    </h2>
                    <p className="text-xl text-gray-600">
                        Seamlessly integrate with the platforms you already use every day
                    </p>
                </div>

                {/* Integrations Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                    {integrations.map((integration, index) => (
                        <Card
                            key={index}
                            className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-gray-300"
                        >
                            <CardContent className="pt-6 pb-6 text-center">
                                <div className="text-5xl mb-3">{integration.logo}</div>
                                <h3 className="font-semibold text-gray-900 mb-1">
                                    {integration.name}
                                </h3>
                                <p className="text-sm text-gray-500">{integration.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-16 text-center">
                    <p className="text-gray-600 mb-4">
                        Can't find your platform?
                        <a href="#" className="text-blue-600 hover:text-blue-700 font-medium ml-2">
                            Request an integration →
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
}
