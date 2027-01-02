import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, message: '' };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, message: error?.message || 'Something went wrong.' };
    }

    componentDidCatch(error, info) {
        console.error('App ErrorBoundary caught:', error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-[65vh] flex items-center justify-center p-6 text-center">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl">
                        <h2 className="text-lg font-black text-white">Page Interrupted</h2>
                        <p className="text-xs text-slate-400">
                            {this.state.message || 'A temporary network or rendering issue occurred.'}
                        </p>
                        <div className="flex gap-2 justify-center">
                            <button
                                onClick={() => {
                                    this.setState({ hasError: false, message: '' });
                                    window.location.reload();
                                }}
                                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                            >
                                Reload App
                            </button>
                            <button
                                onClick={() => {
                                    this.setState({ hasError: false, message: '' });
                                    window.location.href = '/';
                                }}
                                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
                            >
                                Go Home
                            </button>
                        </div>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
