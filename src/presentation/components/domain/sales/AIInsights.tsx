import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Lightbulb } from 'lucide-react';

interface Props {
    insights: string[];
}

export const AIInsights: React.FC<Props> = ({ insights }) => {
    return (
        <Card className="border-none shadow-md bg-gradient-to-br from-indigo-50 to-white backdrop-blur-sm border-l-4 border-l-indigo-500">
            <CardHeader className="flex flex-row items-center space-x-2 pb-2">
                <Lightbulb className="h-5 w-5 text-indigo-500" />
                <CardTitle className="text-lg font-bold">AI 인사이트</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {insights.map((insight, index) => (
                        <li key={index} className="flex items-start">
                            <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                            <p className="text-sm text-slate-700 leading-relaxed font-medium">
                                {insight}
                            </p>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
};
