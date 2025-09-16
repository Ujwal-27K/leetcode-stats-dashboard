import React, { useState, useMemo } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  TextField,
  Box,
  Chip,
  Link,
  IconButton,
  Toolbar,
  Typography,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
} from '@mui/material';
import {
  Search as SearchIcon,
  GetApp as DownloadIcon,
  CheckCircle as SolvedIcon,
  RadioButtonUnchecked as AttemptedIcon,
} from '@mui/icons-material';
import { exportToCSV } from '../utils/csvExport';

const difficultyColors = {
  Easy: 'success',
  Medium: 'warning', 
  Hard: 'error',
};

const StatsTable = ({ data, username }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('questionNumber');
  const [order, setOrder] = useState('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');

  // Filter and sort data
  const processedData = useMemo(() => {
    let filteredData = data.filter((row) => {
      const matchesSearch = row.questionName
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesDifficulty = difficultyFilter
        ? row.difficulty === difficultyFilter
        : true;
      return matchesSearch && matchesDifficulty;
    });

    // Sort data
    filteredData.sort((a, b) => {
      let aValue = a[orderBy];
      let bValue = b[orderBy];

      if (orderBy === 'questionNumber') {
        aValue = parseInt(aValue);
        bValue = parseInt(bValue);
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (order === 'desc') {
        return bValue < aValue ? -1 : bValue > aValue ? 1 : 0;
      }
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    });

    return filteredData;
  }, [data, searchQuery, difficultyFilter, orderBy, order]);

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleExportCSV = () => {
    exportToCSV(processedData, `leetcode-stats-${username}`);
  };

  const createSortHandler = (property) => (event) => {
    handleRequestSort(property);
  };

  const getLeetCodeURL = (titleSlug) => {
    return `https://leetcode.com/problems/${titleSlug}/`;
  };

  const renderStatusIcon = (status) => {
    return status === 'Solved' ? (
      <SolvedIcon color="success" fontSize="small" />
    ) : (
      <AttemptedIcon color="disabled" fontSize="small" />
    );
  };

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - processedData.length) : 0;

  return (
    <Paper sx={{ width: '100%', mb: 2 }}>
      <Toolbar
        sx={{
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          py: 2,
        }}
      >
        <Typography
          sx={{ flex: '1 1 100%' }}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          LeetCode Statistics ({processedData.length} problems)
        </Typography>
        <Tooltip title="Export to CSV">
          <IconButton onClick={handleExportCSV} color="primary">
            <DownloadIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>

      {/* Filters */}
      <Box sx={{ p: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search problems..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 200, flex: 1 }}
        />
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Difficulty</InputLabel>
          <Select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            label="Difficulty"
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Easy">Easy</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="Hard">Hard</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <TableContainer>
        <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle" size="medium">
          <TableHead>
            <TableRow>
              <TableCell sortDirection={orderBy === 'questionNumber' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'questionNumber'}
                  direction={orderBy === 'questionNumber' ? order : 'asc'}
                  onClick={createSortHandler('questionNumber')}
                >
                  #
                </TableSortLabel>
              </TableCell>
              <TableCell sortDirection={orderBy === 'questionName' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'questionName'}
                  direction={orderBy === 'questionName' ? order : 'asc'}
                  onClick={createSortHandler('questionName')}
                >
                  Problem Name
                </TableSortLabel>
              </TableCell>
              <TableCell sortDirection={orderBy === 'difficulty' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'difficulty'}
                  direction={orderBy === 'difficulty' ? order : 'asc'}
                  onClick={createSortHandler('difficulty')}
                >
                  Difficulty
                </TableSortLabel>
              </TableCell>
              <TableCell sortDirection={orderBy === 'status' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'status'}
                  direction={orderBy === 'status' ? order : 'asc'}
                  onClick={createSortHandler('status')}
                >
                  Status
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {processedData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <TableRow hover tabIndex={-1} key={row.questionNumber}>
                  <TableCell component="th" scope="row">
                    {row.questionNumber}
                  </TableCell>
                  <TableCell>
                    <Link
                      href={getLeetCodeURL(row.titleSlug)}
                      target="_blank"
                      rel="noopener noreferrer"
                      underline="hover"
                      color="primary"
                    >
                      {row.questionName}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.difficulty}
                      color={difficultyColors[row.difficulty]}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {renderStatusIcon(row.status)}
                      {row.status}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            {emptyRows > 0 && (
              <TableRow style={{ height: 53 * emptyRows }}>
                <TableCell colSpan={4} />
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={processedData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
};

export default StatsTable;