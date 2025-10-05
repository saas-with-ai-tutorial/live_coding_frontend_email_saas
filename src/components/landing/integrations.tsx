'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const integrations = [
    {
        name: 'Gmail',
        description: 'Email',
        logo: '/logos/gmail.svg',
    },
    {
        name: 'Slack',
        description: 'Team Chat',
        logo: '/logos/slack.svg',
    },
    {
        name: 'WhatsApp',
        description: 'Messaging',
        logo: '/logos/whatsapp.svg',
    },
    {
        name: 'Outlook',
        description: 'Email',
        logo: '/logos/outlook.svg',
    },
    {
        name: 'Telegram',
        description: 'Messaging',
        logo: '/logos/telegram.svg',
    },
    {
        name: 'Discord',
        description: 'Community',
        logo: '/logos/discord.svg',
    },
    {
        name: 'Microsoft Teams',
        description: 'Collaboration',
        logo: '/logos/teams.svg',
    },
    {
        name: 'LinkedIn',
        description: 'Professional',
        logo: '/logos/linkedin.svg',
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
                                <div className="flex justify-center mb-3">
                                    <Image
                                        src={integration.logo}
                                        alt={`${integration.name} logo`}
                                        width={64}
                                        height={64}
                                        className="object-contain"
                                    />
                                </div>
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
