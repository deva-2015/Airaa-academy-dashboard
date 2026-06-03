import { useState, useCallback } from 'react';
import { useApp } from '../contexts/AppContext';
import { calcAvg } from '../utils/student';
import { getAttendanceStatus } from '../utils/attendance';
import type { Student } from '../types';

export interface ChatMessage {
  id: string;
  text: string;
  role: 'user' | 'bot' | 'system';
}

const INITIAL_WELCOME: ChatMessage = {
  id: 'welcome',
  text: "🤖 Hi! I'm Airaa, your intelligent AI assistant. I can help you:\n• Find student information and performance\n• Analyze attendance patterns\n• Get grade insights and recommendations\n• Answer questions about your class\n\nJust ask me anything about your students!",
  role: 'bot',
};

function makeId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}

function findBestMatch(input: string, options: string[]): string | null {
  const lower = input.toLowerCase();
  let best = options[0];
  let bestDist = levenshtein(lower, best.toLowerCase());

  for (const opt of options) {
    const dist = levenshtein(lower, opt.toLowerCase());
    if (dist < bestDist) {
      bestDist = dist;
      best = opt;
    }
  }
  return bestDist <= 3 ? best : null;
}

export function useChatbot() {
  const { state, openProfile, setChatOpen } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);

  const push = useCallback((text: string, role: ChatMessage['role']) => {
    setMessages(prev => [...prev, { id: makeId(), text, role }]);
  }, []);

  const sendMessage = useCallback((input: string) => {
    const text = input.trim();
    if (!text) return;
    push(text, 'user');

    const lower = text.toLowerCase();

    // Generate intelligent responses based on query
    if (!state.currentTeacher) {
      push("Please log in first to access student information.", 'bot');
      return;
    }

    // Check what they're asking about
    const isAskingAboutPerformance = /performance|grade|score|mark|how.*doing|progress|struggling|needs.*help|weak/i.test(lower);
    const isAskingAboutAttendance = /attendance|present|absent|missing|skip.*class|coming.*class/i.test(lower);
    const isAskingAboutStats = /average|statistics|stats|total|overall|summary/i.test(lower);
    const isAskingAboutBest = /best.*student|top.*performer|highest|who.*good|excellent/i.test(lower);
    const isAskingAboutWorst = /worst|lowest|struggling|poor.*performance|fail/i.test(lower);

    const myStudents = state.students.filter(s => state.currentTeacher?.classes.includes(s.class));

    // Try to find specific student
    const studentNameMatch = lower.match(/(?:find|show|get|about|for)\s+([a-z\s]+?)(?:\s+grade|\s+class|\s+roll|$|[?])/i);
    const rollMatch = lower.match(/roll[:\s]+(\d+)|#(\d+)/i);
    const classMatch = lower.match(/class[:\s]+([1-9](?:a|b)?)/i);

    if (studentNameMatch || rollMatch || classMatch) {
      let matches: Student[] = [];

      if (studentNameMatch) {
        const name = studentNameMatch[1].trim();
        matches = myStudents.filter(s => s.name.toLowerCase().includes(name.toLowerCase()));
        if (matches.length === 0) {
          const bestName = findBestMatch(name, myStudents.map(s => s.name));
          if (bestName) matches = myStudents.filter(s => s.name === bestName);
        }
      }
      if (rollMatch && matches.length === 0) {
        const roll = parseInt(rollMatch[1] || rollMatch[2]);
        matches = myStudents.filter(s => s.roll === roll);
      }
      if (classMatch && matches.length === 0) {
        const cls = classMatch[1];
        matches = myStudents.filter(s => s.class.toLowerCase().includes(cls.toLowerCase()));
      }

      if (matches.length === 1) {
        const student = matches[0];
        const avg = calcAvg(student);
        const status = getAttendanceStatus(student);

        push(
          `📊 **${student.name}** (Class ${student.class}, Roll #${student.roll})\n\n` +
          `Grade Average: ${avg}%\n` +
          `Attendance: ${status} (${student.attendance}%)\n` +
          `Math: ${student.math} | Science: ${student.science} | English: ${student.english}\n\n` +
          `💡 Tap to view full profile`,
          'bot'
        );

        setTimeout(() => {
          openProfile(student);
          setChatOpen(false);
        }, 500);
        return;
      } else if (matches.length > 1) {
        push(
          `Found ${matches.length} students. Please be more specific:\n\n` +
          matches.slice(0, 5).map(s => `• ${s.name} (Class ${s.class}, Roll #${s.roll})`).join('\n'),
          'bot'
        );
        return;
      }
    }

    // Analytics & insights
    if (isAskingAboutStats) {
      const avgGrade = Math.round(myStudents.reduce((sum, s) => sum + calcAvg(s), 0) / myStudents.length);
      const avgAttendance = Math.round(myStudents.reduce((sum, s) => sum + s.attendance, 0) / myStudents.length);
      const topStudent = myStudents.reduce((max, s) => calcAvg(s) > calcAvg(max) ? s : max);
      const bottomStudent = myStudents.reduce((min, s) => calcAvg(s) < calcAvg(min) ? s : min);
      const bestAttendance = myStudents.reduce((max, s) => s.attendance > max.attendance ? s : max);
      const worstAttendance = myStudents.reduce((min, s) => s.attendance < min.attendance ? s : min);
      const gradeRange = `${Math.round(bottomStudent ? calcAvg(bottomStudent) : 0)}% - ${Math.round(calcAvg(topStudent))}%`;

      push(
        `📊 **Complete Class Analytics**\n\n` +
        `👥 Total Students: ${myStudents.length}\n\n` +
        `**Grades:**\n` +
        `📈 Average: ${avgGrade}%\n` +
        `🏆 Range: ${gradeRange}\n` +
        `⭐ Top: ${topStudent.name} (${Math.round(calcAvg(topStudent))}%)\n\n` +
        `**Attendance:**\n` +
        `📅 Average: ${avgAttendance}%\n` +
        `✅ Best: ${bestAttendance.name} (${bestAttendance.attendance}%)\n` +
        `⚠️ Lowest: ${worstAttendance.name} (${worstAttendance.attendance}%)`,
        'bot'
      );
      return;
    }

    if (isAskingAboutPerformance) {
      const below70 = myStudents.filter(s => calcAvg(s) < 70);
      const above90 = myStudents.filter(s => calcAvg(s) >= 90);
      const avg50to70 = myStudents.filter(s => calcAvg(s) >= 70 && calcAvg(s) < 90);
      const classAvg = Math.round(myStudents.reduce((sum, s) => sum + calcAvg(s), 0) / myStudents.length);

      let insight = '';
      if (below70.length === 0) {
        insight = '✨ Excellent! All students are performing above 70%.';
      } else if (below70.length <= 3) {
        insight = `⚠️ ${below70.length} student(s) need targeted support. Consider extra sessions.`;
      } else {
        insight = `⚠️ ${below70.length} students are struggling. This needs immediate attention!`;
      }

      push(
        `📚 **Class Performance Analysis**\n\n` +
        `Class Average: ${classAvg}%\n` +
        `🏆 Excellent (90%+): ${above90.length} students\n` +
        `✅ Good (70-90%): ${avg50to70.length} students\n` +
        `⚠️ Below 70%: ${below70.length} students\n\n` +
        `${insight}\n\n` +
        `${below70.length > 0 ? 'Students needing support:\n' + below70.slice(0, 5).map(s => `• ${s.name} (${calcAvg(s)}%)`).join('\n') : ''}`,
        'bot'
      );
      return;
    }

    if (isAskingAboutAttendance) {
      const lowAttendance = myStudents.filter(s => s.attendance < 75);
      const veryLow = myStudents.filter(s => s.attendance < 60);
      const classAttendance = Math.round(myStudents.reduce((sum, s) => sum + s.attendance, 0) / myStudents.length);

      let attendanceInsight = '';
      if (classAttendance >= 90) {
        attendanceInsight = '✨ Excellent attendance! Keep it up.';
      } else if (classAttendance >= 80) {
        attendanceInsight = '✅ Good attendance overall.';
      } else if (classAttendance >= 75) {
        attendanceInsight = '⚠️ Attendance is slightly below ideal. Some follow-up needed.';
      } else {
        attendanceInsight = '⚠️ Class attendance needs improvement. Contact parents/guardians.';
      }

      push(
        `📅 **Attendance Analysis**\n\n` +
        `Class Average: ${classAttendance}%\n` +
        `✅ Good Attendance (75%+): ${myStudents.length - lowAttendance.length} students\n` +
        `⚠️ Low Attendance (<75%): ${lowAttendance.length} students\n` +
        `🔴 Very Low (<60%): ${veryLow.length} students\n\n` +
        `${attendanceInsight}\n\n` +
        `${veryLow.length > 0 ? 'Critical:\n' + veryLow.slice(0, 3).map(s => `• ${s.name} (${s.attendance}%)`).join('\n') : ''}`,
        'bot'
      );
      return;
    }

    if (isAskingAboutBest) {
      const topStudent = myStudents.reduce((max, s) => calcAvg(s) > calcAvg(max) ? s : max);
      const topAttendance = myStudents.reduce((max, s) => s.attendance > max.attendance ? s : max);

      push(
        `🏆 **Top Performers**\n\n` +
        `⭐ Best Grades: ${topStudent.name}\n` +
        `   Average: ${Math.round(calcAvg(topStudent))}%\n\n` +
        `✅ Best Attendance: ${topAttendance.name}\n` +
        `   Attendance: ${topAttendance.attendance}%`,
        'bot'
      );
      return;
    }

    if (isAskingAboutWorst) {
      const struggling = myStudents.filter(s => calcAvg(s) < 70).sort((a, b) => calcAvg(a) - calcAvg(b));
      const lowAttendance = myStudents.filter(s => s.attendance < 75).sort((a, b) => a.attendance - b.attendance);

      if (struggling.length === 0 && lowAttendance.length === 0) {
        push(
          `✨ Great news! No students are struggling with grades or attendance.`,
          'bot'
        );
        return;
      }

      push(
        `⚠️ **Students Needing Support**\n\n` +
        `${struggling.length > 0 ? `**Low Grades (<70%):**\n` + struggling.slice(0, 3).map(s => `• ${s.name} (${Math.round(calcAvg(s))}%)`).join('\n') + '\n\n' : ''}` +
        `${lowAttendance.length > 0 ? `**Low Attendance (<75%):**\n` + lowAttendance.slice(0, 3).map(s => `• ${s.name} (${s.attendance}%)`).join('\n') : ''}`,
        'bot'
      );
      return;
    }

    // Default helpful response
    push(
      `I can help you with:\n\n` +
      `• Find student by name, class, or roll number\n` +
      `• Check grades and performance\n` +
      `• Review attendance patterns\n` +
      `• Get detailed class analytics\n` +
      `• Identify top performers\n` +
      `• Find students needing support\n\n` +
      `Examples: "How is Aarav doing?" "Show top students" "Who's struggling?" "Class 5A attendance"`,
      'bot'
    );
  }, [state.currentTeacher, state.students, push, openProfile, setChatOpen]);

  return { messages, sendMessage };
}
