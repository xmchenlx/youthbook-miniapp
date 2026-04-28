    export function weekDay(dateStr) {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return '';
      const dayOfWeek = date.getDay();
      const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
      return days[dayOfWeek] || '';
    }