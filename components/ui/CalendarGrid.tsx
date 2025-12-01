import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { CalendarEvent } from '../../shared/types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const DAY_SIZE = (SCREEN_WIDTH - 48 - 48) / 7; // padding and gaps

interface CalendarGridProps {
  events: CalendarEvent[];
  month?: number;
  year?: number;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  events,
  month = 10, // November (0-indexed)
  year = 2025,
}) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      width: '100%',
    },
    weekDays: {
      flexDirection: 'row',
      marginBottom: 8,
    },
    weekDay: {
      width: DAY_SIZE,
      alignItems: 'center',
      paddingVertical: 8,
    },
    weekDayText: {
      fontSize: 12,
      fontWeight: '600',
      color: theme.mutedForeground,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 4,
    },
    dayCell: {
      width: DAY_SIZE,
      aspectRatio: 1,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.border,
      position: 'relative',
    },
    emptyDay: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
    },
    today: {
      backgroundColor: theme.primary,
      borderColor: theme.primary,
    },
    dayNumber: {
      fontSize: 14,
      fontWeight: '500',
      color: theme.foreground,
    },
    todayNumber: {
      color: theme.primaryForeground,
    },
    eventIndicators: {
      position: 'absolute',
      bottom: 2,
      flexDirection: 'row',
      gap: 2,
    },
    eventDot: {
      width: 4,
      height: 4,
      borderRadius: 2,
    },
  });

  const weekDays = ['M', 'T', 'O', 'T', 'F', 'L', 'S'];

  // Get days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const startDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; // Adjust for Monday start

  const today = new Date().getDate();
  const isCurrentMonth =
    new Date().getMonth() === month && new Date().getFullYear() === year;

  const getEventsForDay = (day: number) => {
    return events.filter((event) => event.date === day);
  };

  const renderEventIcon = (event: CalendarEvent) => {
    const iconProps = { size: 12, color: event.color };

    switch (event.type) {
      case 'birthday':
        return <MaterialCommunityIcons name="cake-variant" {...iconProps} />;
      case 'trip':
        return <Feather name="truck" {...iconProps} />;
      case 'event':
        return <Feather name="star" {...iconProps} />;
      case 'lunch':
        return <MaterialCommunityIcons name="silverware-fork-knife" {...iconProps} />;
      default:
        return null;
    }
  };

  const days = [];

  // Empty cells before first day
  for (let i = 0; i < startDay; i++) {
    days.push(
      <View key={`empty-${i}`} style={[styles.dayCell, styles.emptyDay]} />
    );
  }

  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const dayEvents = getEventsForDay(day);
    const isToday = isCurrentMonth && day === today;

    days.push(
      <View key={day} style={[styles.dayCell, isToday && styles.today]}>
        <Text style={[styles.dayNumber, isToday && styles.todayNumber]}>
          {day}
        </Text>
        {dayEvents.length > 0 && (
          <View style={styles.eventIndicators}>
            {dayEvents.slice(0, 3).map((event, index) => (
              <View
                key={index}
                style={[styles.eventDot, { backgroundColor: event.color }]}
              />
            ))}
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Week days header */}
      <View style={styles.weekDays}>
        {weekDays.map((day, index) => (
          <View key={index} style={styles.weekDay}>
            <Text style={styles.weekDayText}>{day}</Text>
          </View>
        ))}
      </View>

      {/* Calendar grid */}
      <View style={styles.grid}>{days}</View>
    </View>
  );
};
