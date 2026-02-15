'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/presentation/components/ui/avatar';
import { Button } from '@/presentation/components/ui/button';
import { Customer } from '@/domain/entities/Customer';
import { CalendarDays, Mail, Phone, User } from 'lucide-react';

interface CustomerProfileCardProps {
    customer: Customer;
}

export function CustomerProfileCard({ customer }: CustomerProfileCardProps) {
    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-bold">프로필 정보</CardTitle>
                <Button variant="outline" size="sm">수정</Button>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center py-6">
                    <Avatar className="h-24 w-24 mb-4 border-2 border-primary/10">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${customer.name}`} alt={customer.name} />
                        <AvatarFallback><User /></AvatarFallback>
                    </Avatar>
                    <h2 className="text-2xl font-bold mb-1">{customer.name}</h2>
                    <p className="text-sm text-muted-foreground mb-4">{customer.email}</p>

                    <div className="w-full space-y-3 mt-4 pt-4 border-t">
                        <div className="flex items-center text-sm">
                            <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span>{customer.email}</span>
                        </div>
                        <div className="flex items-center text-sm">
                            <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span>{customer.phone || '전화번호 정보 없음'}</span>
                        </div>
                        <div className="flex items-center text-sm">
                            <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span>가입일: {new Date(customer.createdAt).toLocaleDateString('ko-KR')}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
