import cron from 'node-cron';
import DreamRequest from '../models/DreamRequest.js';

const generateIntelligentReport = (dream) => {
  const input = `${dream.theme.toLowerCase()} ${dream.details.toLowerCase()}`;

  const themes = {
    Serenity: {
      keywords: ['ocean', 'water', 'stars', 'calm', 'peace', 'sea', 'swim', 'sky'],
      palette: ['#1A3A5A', '#2E6A9A', '#A3C2E2'], // Blues
      score: 0,
    },
    Excitement: {
      keywords: ['city', 'future', 'cyber', 'neon', 'chase', 'fast', 'lights'],
      palette: ['#E935C1', '#7775D6', '#4A2E6A'], // Neons
      score: 0,
    },
    Awe: {
      keywords: ['forest', 'nature', 'galaxy', 'giant', 'mountain', 'ancient'],
      palette: ['#047857', '#34d399', '#a7f3d0'], // Greens
      score: 0,
    },
    Nostalgia: {
      keywords: ['memory', 'past', 'happy', 'friend', 'home', 'childhood'],
      palette: ['#f59e0b', '#fcd34d', '#fef3c7'], // Golds
      score: 0,
    },
  };

  const words = input.split(/\s+/);
  words.forEach(word => {
    for (const theme in themes) {
      if (themes[theme].keywords.includes(word)) {
        themes[theme].score++;
      }
    }
  });

  let winningTheme = 'Intrigue';
  let maxScore = 0;
  for (const theme in themes) {
    if (themes[theme].score > maxScore) {
      maxScore = themes[theme].score;
      winningTheme = theme;
    }
  }
  
  const baseClarity = 80;
  const detailBonus = Math.min(dream.details.length / 10, 19);
  const clarityScore = Math.round(baseClarity + detailBonus);

  const summary = `Based on your input, the Dream Engine constructed a narrative with a dominant emotion of ${winningTheme}. The experience, centered around "${dream.theme}", achieved a clarity score of ${clarityScore}%.`;

  return {
    summary,
    dominantEmotion: winningTheme,
    colorPalette: themes[winningTheme]?.palette || ['#4A2E6A', '#7A5C9A', '#C3A6E2'],
    clarityScore,
  };
};

const processDreams = () => {
  cron.schedule('* * * * *', async () => {
    console.log('Dream Engine running a smarter cycle...');
    const scheduledDreams = await DreamRequest.find({ status: 'Scheduled' });
    
    for (const dream of scheduledDreams) {
      dream.status = 'Processing';
      await dream.save();
      
      setTimeout(async () => {
        dream.status = 'Delivered';
        dream.deliveredAt = new Date();
        dream.dreamReport = generateIntelligentReport(dream);
        await dream.save();
        console.log(`Dream ${dream._id} has been delivered with intelligent report.`);
      }, 10000);
    }
  });
};

export default processDreams;