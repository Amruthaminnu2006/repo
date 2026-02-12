import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/Card';
import { Input } from '../components/Input';
import { Label } from '../components/Label';
import { User } from 'lucide-react';

export const Profile: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <div className="flex items-center space-x-4 mb-8">
                <div className="bg-indigo-500/10 p-4 rounded-2xl">
                    <User className="h-12 w-12 text-indigo-400" />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-white">Profile Settings</h1>
                    <p className="text-slate-400">Manage your account settings and preferences.</p>
                </div>
            </div>

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Update your personal details here.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" defaultValue={user?.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" defaultValue={user?.email} disabled />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Input id="bio" placeholder="Tell us a little bit about yourself" />
                        </div>
                    </CardContent>
                    <div className="px-6 py-4 border-t flex justify-end">
                        <Button>Save Changes</Button>
                    </div>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Account Security</CardTitle>
                        <CardDescription>Manage your password and security settings.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="current-password">Current Password</Label>
                            <Input id="current-password" type="password" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="new-password">New Password</Label>
                            <Input id="new-password" type="password" />
                        </div>
                    </CardContent>
                    <div className="px-6 py-4 border-t flex justify-end">
                        <Button variant="outline">Update Password</Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};
