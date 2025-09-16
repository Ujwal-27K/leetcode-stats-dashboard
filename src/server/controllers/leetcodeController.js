const { validationResult } = require('express-validator');
const { body } = require('express-validator');
const leetcodeService = require('../services/leetcodeService');
const json2csv = require('json2csv'); // Updated import for v5

const getUserStats = async (req, res) => {
  try {
    const { username } = req.params;
    
    // Validate username
    if (!username || !/^[a-zA-Z0-9_-]+$/.test(username)) {
      return res.status(400).json({
        error: {
          message: 'Invalid username format',
          status: 400
        }
      });
    }

    console.log(`Fetching stats for user: ${username}`);
    
    const stats = await leetcodeService.fetchUserStats(username);
    
    res.json({
      success: true,
      data: stats,
      meta: {
        username,
        totalProblems: stats.length,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error in getUserStats:', error);
    
    if (error.message.includes('User not found')) {
      return res.status(404).json({
        error: {
          message: 'LeetCode user not found',
          status: 404
        }
      });
    }
    
    if (error.message.includes('Rate limit')) {
      return res.status(429).json({
        error: {
          message: 'Rate limit exceeded. Please try again later.',
          status: 429
        }
      });
    }
    
    res.status(500).json({
      error: {
        message: 'Failed to fetch user statistics',
        status: 500,
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      }
    });
  }
};

const downloadCSV = async (req, res) => {
  try {
    const { username } = req.params;
    
    // Validate username
    if (!username || !/^[a-zA-Z0-9_-]+$/.test(username)) {
      return res.status(400).json({
        error: {
          message: 'Invalid username format',
          status: 400
        }
      });
    }

    console.log(`Generating CSV for user: ${username}`);
    
    const stats = await leetcodeService.fetchUserStats(username);
    
    if (!stats || stats.length === 0) {
      return res.status(404).json({
        error: {
          message: 'No data found for this user',
          status: 404
        }
      });
    }

    // Prepare data for CSV
    const csvData = stats.map(problem => ({
      'Question Number': problem.questionNumber,
      'Question Name': problem.questionName,
      'Difficulty Level': problem.difficulty,
      'Status': problem.status,
      'LeetCode URL': `https://leetcode.com/problems/${problem.titleSlug}/`
    }));

    // Generate CSV using v5 syntax
    const csv = json2csv.parse(csvData, {
      fields: ['Question Number', 'Question Name', 'Difficulty Level', 'Status', 'LeetCode URL']
    });

    // Set headers for file download
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `leetcode-stats-${username}-${timestamp}.csv`;
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(csv);

  } catch (error) {
    console.error('Error in downloadCSV:', error);
    
    res.status(500).json({
      error: {
        message: 'Failed to generate CSV file',
        status: 500,
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      }
    });
  }
};

module.exports = {
  getUserStats,
  downloadCSV
};
