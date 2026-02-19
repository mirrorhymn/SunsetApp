import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { eachMonthOfInterval, startOfYear, endOfYear, format, isSameMonth, isWithinInterval, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';
import { useGoalsStore } from '../../stores';
import { MonthCard } from './MonthCard';

interface YearViewProps {
    onMonthClick: (year: number, month: number) => void;
    onSettingsClick: () => void;
    onGoalsClick: () => void;
}

// Константы для кварталов
const QUARTERS = [
    { name: 'Q1', title: '1 квартал' },
    { name: 'Q2', title: '2 квартал' },
    { name: 'Q3', title: '3 квартал' },
    { name: 'Q4', title: '4 квартал' },
] as const;

const SWIPE_THRESHOLD = 100;

export const YearView: React.FC<YearViewProps> = ({ 
    onMonthClick, 
    onSettingsClick, 
    onGoalsClick 
}) => {
    const currentYear = new Date().getFullYear();
    const today = new Date();
    const { goals } = useGoalsStore();
    
    const [currentQuarter, setCurrentQuarter] = useState(Math.floor(today.getMonth() / 3));
    const [yearTag, setYearTag] = useState('');
    const [isEditingTag, setIsEditingTag] = useState(false);

    // Мемоизация месяцев года
    const months = useMemo(() => 
        eachMonthOfInterval({ 
            start: startOfYear(new Date(currentYear, 0, 1)), 
            end: endOfYear(new Date(currentYear, 0, 1)) 
        }),
        [currentYear]
    );

    // Вычисление данных для каждого месяца
    const monthsData = useMemo(() => {
        return months.map((monthDate, index) => {
            // Активные цели для этого месяца
            const activeGoals = goals.filter((goal) => {
                if (goal.status !== 'active') return false;
                
                const goalStart = parseISO(goal.startDate);
                const goalEnd = parseISO(goal.endDate);
                
                return isWithinInterval(monthDate, { start: goalStart, end: goalEnd });
            });

            // Средний прогресс целей
            const averageProgress = activeGoals.length > 0
                ? activeGoals.reduce((sum, goal) => {
                    if (goal.type === 'quantitative' && goal.target) {
                        return sum + Math.min((goal.current / goal.target) * 100, 100);
                    } else if (goal.type === 'qualitative' && goal.subtasks.length > 0) {
                        return sum + (goal.current / goal.subtasks.length) * 100;
                    }
                    return sum;
                }, 0) / activeGoals.length
                : 0;

            return {
                date: monthDate,
                monthName: format(monthDate, 'LLLL', { locale: ru }),
                monthIndex: index,
                activeGoalsCount: activeGoals.length,
                averageProgress,
                isCurrentMonth: isSameMonth(monthDate, today),
            };
        });
    }, [months, goals, today]);

    // Группировка по кварталам
    const quarters = useMemo(() => 
        QUARTERS.map((quarter, index) => ({
            ...quarter,
            months: monthsData.slice(index * 3, (index + 1) * 3)
        })),
        [monthsData]
    );

    // Обработчики
    const handleSwipe = useCallback((direction: 'left' | 'right') => {
        setCurrentQuarter(prev => {
            if (direction === 'left' && prev < 3) return prev + 1;
            if (direction === 'right' && prev > 0) return prev - 1;
            return prev;
        });
    }, []);

    const handleDragEnd = useCallback((_: any, info: PanInfo) => {
        if (info.offset.x > SWIPE_THRESHOLD) handleSwipe('right');
        else if (info.offset.x < -SWIPE_THRESHOLD) handleSwipe('left');
    }, [handleSwipe]);

    const handleYearTagSubmit = useCallback(() => {
        setIsEditingTag(false);
    }, []);

    return (
        <div className="base-container">
            <div className="base-content">
                {/* Header */}
                <header className="base-header">
                    <div className="year-header">
                        <div className="year-title-row">
                            <h1 className="year-title">{currentYear}</h1>
                            
                            {isEditingTag ? (
                                <input
                                    type="text"
                                    value={yearTag}
                                    onChange={(e) => setYearTag(e.target.value.slice(0, 20))}
                                    onBlur={handleYearTagSubmit}
                                    onKeyPress={(e) => e.key === 'Enter' && handleYearTagSubmit()}
                                    placeholder="Тег года..."
                                    className="year-tag-input"
                                    autoFocus
                                />
                            ) : yearTag ? (
                                <span className="year-tag" onClick={() => setIsEditingTag(true)}>
                                    {yearTag}
                                </span>
                            ) : null}
                            
                            <button
                                onClick={() => setIsEditingTag(true)}
                                className="year-edit-btn"
                                aria-label="Редактировать тег"
                            >
                                ✏️
                            </button>
                        </div>
                        
                        <div className="year-actions">
                            <button onClick={onGoalsClick} className="icon-btn" aria-label="Цели">
                                🎯
                            </button>
                            <button onClick={onSettingsClick} className="icon-btn" aria-label="Настройки">
                                ⚙️
                            </button>
                        </div>
                    </div>

                    {/* Quarter Navigator */}
                    <nav className="quarter-nav">
                        <button
                            onClick={() => handleSwipe('right')}
                            className="nav-arrow"
                            disabled={currentQuarter === 0}
                            aria-label="Предыдущий квартал"
                        >
                            ←
                        </button>

                        <div className="quarter-indicators" role="tablist">
                            {quarters.map((q, i) => (
                                <button
                                    key={q.name}
                                    onClick={() => setCurrentQuarter(i)}
                                    className={`quarter-dot ${i === currentQuarter ? 'active' : ''}`}
                                    role="tab"
                                    aria-selected={i === currentQuarter}
                                    aria-label={q.title}
                                />
                            ))}
                        </div>

                        <button
                            onClick={() => handleSwipe('left')}
                            className="nav-arrow"
                            disabled={currentQuarter === 3}
                            aria-label="Следующий квартал"
                        >
                            →
                        </button>
                    </nav>
                </header>

                {/* Scrollable Quarter Content */}
                <div className="base-scroll">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentQuarter}
                            className="quarter-view"
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.3 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.2}
                            onDragEnd={handleDragEnd}
                        >
                            <h2 className="quarter-title">{quarters[currentQuarter].title}</h2>
                            
                            <div className="quarter-months">
                                {quarters[currentQuarter].months.map((month, index) => (
                                    <MonthCard
                                        key={month.monthIndex}
                                        monthName={month.monthName}
                                        monthIndex={month.monthIndex}
                                        year={currentYear}
                                        activeGoalsCount={month.activeGoalsCount}
                                        averageProgress={month.averageProgress}
                                        isCurrentMonth={month.isCurrentMonth}
                                        onClick={() => onMonthClick(currentYear, month.monthIndex)}
                                        index={index}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};