"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  username: string;
  email: string;
  role: "admin" | "developer" | "viewer";
}

interface AWSService {
  name: string;
  displayName: string;
  description: string;
  status: "running" | "stopped" | "pending";
  icon: string;
  color: string;
  usage: number;
}

const services: AWSService[] = [
  { name: "s3", displayName: "S3", description: "Object Storage", status: "running", icon: "🪣", color: "from-orange-500 to-orange-600", usage: 68 },
  { name: "dynamodb", displayName: "DynamoDB", description: "NoSQL Database", status: "running", icon: "📊", color: "from-blue-500 to-blue-600", usage: 45 },
  { name: "lambda", displayName: "Lambda", description: "Serverless Compute", status: "stopped", icon: "⚡", color: "from-purple-500 to-purple-600", usage: 0 },
  { name: "sqs", displayName: "SQS", description: "Message Queue", status: "running", icon: "📨", color: "from-red-500 to-red-600", usage: 82 },
  { name: "sns", displayName: "SNS", description: "Pub/Sub Messaging", status: "stopped", icon: "🔔", color: "from-yellow-500 to-yellow-600", usage: 0 },
  { name: "apigateway", displayName: "API Gateway", description: "API Management", status: "running", icon: "🔌", color: "from-indigo-500 to-indigo-600", usage: 56 },
  { name: "ec2", displayName: "EC2", description: "Virtual Servers", status: "running", icon: "🖥️", color: "from-gray-600 to-gray-700", usage: 73 },
  { name: "iam", displayName: "IAM", description: "Identity & Access", status: "running", icon: "🔐", color: "from-green-500 to-green-600", usage: 34 },
  { name: "cloudwatch", displayName: "CloudWatch", description: "Monitoring", status: "running", icon: "📈", color: "from-teal-500 to-teal-600", usage: 91 },
  { name: "rds", displayName: "RDS", description: "Relational Database", status: "stopped", icon: "🗄️", color: "from-cyan-500 to-cyan-600", usage: 0 },
];

export default function ConsolePage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [servicesState, setServicesState] = useState<AWSService[]>(services);
  const [user, setUser] = useState<User | null>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [recentServices, setRecentServices] = useState<string[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem("cloudbox_user");
    if (!userData) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(userData));
    
    const recent = localStorage.getItem("cloudbox_recent_services");
    if (recent) {
      setRecentServices(JSON.parse(recent));
    }
  }, [router]);

  const filteredServices = servicesState.filter(service =>
    service.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleService = (serviceName: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setServicesState(servicesState.map(service =>
      service.name === serviceName
        ? { ...service, status: service.status === "running" ? "stopped" : "running" }
        : service
    ));
  };

  const addToRecent = (serviceName: string) => {
    const updated = [serviceName, ...recentServices.filter(s => s !== serviceName)].slice(0, 4);
    setRecentServices(updated);
    localStorage.setItem("cloudbox_recent_services", JSON.stringify(updated));
  };

  const runningCount = servicesState.filter(s => s.status === "running").length;
  const totalUsage = Math.round(servicesState.reduce((acc, s) => acc + s.usage, 0) / servicesState.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <span className="text-xl">☁️</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">CloudBox</h1>
                  <p className="text-xs text-gray-500">Local AWS Console</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl transition-all">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-none focus:outline-none text-sm w-48"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-xl">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-gray-700">us-east-1</span>
              </div>
              
              {user && (
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-xl transition-all"
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-left hidden lg:block">
                      <p className="text-sm font-medium text-gray-900">{user.username}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                    </div>
                  </button>
                  {showProfileMenu && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)}></div>
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                        <Link
                          href="/console/profile"
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                            {user.username.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{user.username}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                        </Link>
                        <div className="border-t my-2"></div>
                        <button
                          onClick={() => {
                            localStorage.removeItem("cloudbox_user");
                            router.push("/login");
                          }}
                          className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                          </svg>
                          Sign Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-900">{runningCount}/{servicesState.length}</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Services Running</p>
            <p className="text-xs text-gray-400 mt-1">{servicesState.length - runningCount} services stopped</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-900">{totalUsage}%</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Average Usage</p>
            <p className="text-xs text-gray-400 mt-1">Across all services</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-900">24</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Active Resources</p>
            <p className="text-xs text-gray-400 mt-1">Total deployed</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-900">$0.00</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Monthly Cost</p>
            <p className="text-xs text-gray-400 mt-1">Local environment</p>
          </div>
        </div>

        {/* Recent Services */}
        {recentServices.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Recently Visited
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {recentServices.map(serviceName => {
                const service = services.find(s => s.name === serviceName);
                if (!service) return null;
                return (
                  <Link
                    key={serviceName}
                    href={`/console/${serviceName}`}
                    onClick={() => addToRecent(serviceName)}
                    className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all min-w-fit"
                  >
                    <div className={`w-10 h-10 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center text-lg`}>
                      {service.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{service.displayName}</p>
                      <p className="text-xs text-gray-500">{service.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* All Services */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            All Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredServices.map((service) => (
              <Link
                key={service.name}
                href={`/console/${service.name}`}
                onClick={() => addToRecent(service.name)}
                className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                    {service.icon}
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    service.status === "running" ? "bg-green-100 text-green-700" :
                    service.status === "stopped" ? "bg-gray-100 text-gray-600" :
                    "bg-yellow-100 text-yellow-700"
                  }`}>
                    {service.status}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                  {service.displayName}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                
                {service.usage > 0 && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Usage</span>
                      <span className="font-medium text-gray-700">{service.usage}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${service.color} rounded-full transition-all duration-500`}
                        style={{ width: `${service.usage}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400 font-medium">us-east-1</span>
                  <button
                    onClick={(e) => toggleService(service.name, e)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      service.status === "running"
                        ? "bg-red-50 text-red-600 hover:bg-red-100"
                        : "bg-green-50 text-green-600 hover:bg-green-100"
                    }`}
                  >
                    {service.status === "running" ? "Stop" : "Start"}
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="group p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-lg">📊</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">CloudWatch</p>
                  <p className="text-xs text-gray-400">Monitoring</p>
                </div>
              </div>
            </button>
            <button className="group p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🔍</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Resource Explorer</p>
                  <p className="text-xs text-gray-400">Search</p>
                </div>
              </div>
            </button>
            <button className="group p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-lg">📋</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Cost Explorer</p>
                  <p className="text-xs text-gray-400">Billing</p>
                </div>
              </div>
            </button>
            <button className="group p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🛡️</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Security Hub</p>
                  <p className="text-xs text-gray-400">Security</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>© 2026 CloudBox. Local AWS Infrastructure Console.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gray-900 transition-colors">Documentation</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Support</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}