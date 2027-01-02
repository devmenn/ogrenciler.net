import { useEffect, useState } from "react";
import { Moon, Sun , ArrowDown } from "lucide-react";
import { GradeCalculator } from "./components/GradeCalculator";
import { PomodoroTimer } from "./components/PomodoroTimer";
import { ExamCountdown } from "./components/ExamCountdown";
import { COPY, type Language } from './i18n';

export default function App() {
    const [lang, setlang] = useState<Language>(() => {
        try{
            const saved = window.localStorage.getItem('ogrenciler-lang');
            return saved === 'tr' ? 'tr' : 'en';
        } catch {
            return 'en';
        }
    });

    const [isDark, setIsDark] = useState<boolean>(() => {
        try{
            const saved = window.localStorage.getItem('ogrenciler-theme');
            return saved !== null ? Boolean(saved) : false;
        } catch {
            return false;
        }
    });

    const t = COPY[lang];
    
    useEffect (() => {
        document.documentElement.lang = lang;
        document.title = t.metaTitle;
        try {
            window.localStorage.setItem('ogrenciler-lang', lang);
        } catch  {

        }
    }, [lang, t.metaTitle]);

    useEffect (() => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        try {
            window.localStorage.setItem('ogrenciler-theme-dark', String(isDark));
        } catch {

        }
    }, [isDark]);

    return (
        <div className="min-h screen bg-slate-50 text-slate-900 dark:bg-slate-900 text-slate-50 transition-colors duration-200">
            <header className="sticky top-0 z-40 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8"
                    <a
                        href= "#top"
                        className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
                    >
                        ogrenciler.net
                    </a>

                    <nav
                        aria-label={t.nav.mainMenuLabel}
                        className="hidden-md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400"
                    >
                        <a
                            href="#ortalama"
                            className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
                        >
                            {t.nav.grades}
                        </a>
                    
        </div>
    )