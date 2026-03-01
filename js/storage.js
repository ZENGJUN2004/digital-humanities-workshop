// 存储管理逻辑
class StorageManager {
  constructor() {
    this.storageKey = 'digitalHumanitiesProgress';
  }

  // 获取所有进度数据
  getProgress() {
    try {
      const progress = localStorage.getItem(this.storageKey);
      return progress ? JSON.parse(progress) : {
        mastered: [],
        viewed: [],
        quizResults: {}
      };
    } catch (error) {
      console.error('Error getting progress from localStorage:', error);
      return {
        mastered: [],
        viewed: [],
        quizResults: {}
      };
    }
  }

  // 保存进度数据
  saveProgress(progress) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(progress));
    } catch (error) {
      console.error('Error saving progress to localStorage:', error);
    }
  }

  // 标记概念为已掌握
  markAsMastered(id) {
    const progress = this.getProgress();
    if (!progress.mastered.includes(id)) {
      progress.mastered.push(id);
      this.saveProgress(progress);
    }
  }

  // 标记概念为已查看
  markAsViewed(id) {
    const progress = this.getProgress();
    if (!progress.viewed.includes(id)) {
      progress.viewed.push(id);
      this.saveProgress(progress);
    }
  }

  // 记录测试结果
  recordQuizResult(id, score) {
    const progress = this.getProgress();
    progress.quizResults[id] = score;
    this.saveProgress(progress);
  }

  // 检查概念是否已掌握
  isMastered(id) {
    const progress = this.getProgress();
    return progress.mastered.includes(id);
  }

  // 检查概念是否已查看
  isViewed(id) {
    const progress = this.getProgress();
    return progress.viewed.includes(id);
  }

  // 获取测试结果
  getQuizResult(id) {
    const progress = this.getProgress();
    return progress.quizResults[id] || 0;
  }

  // 获取学习统计
  getStats() {
    const progress = this.getProgress();
    return {
      totalViewed: progress.viewed.length,
      totalMastered: progress.mastered.length,
      quizResults: progress.quizResults
    };
  }

  // 重置所有进度
  resetProgress() {
    try {
      localStorage.removeItem(this.storageKey);
    } catch (error) {
      console.error('Error resetting progress:', error);
    }
  }
}

// 导出实例
const storageManager = new StorageManager();
