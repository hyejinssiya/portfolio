import React, { useEffect } from 'react';
import { Button, Stack } from '@mui/material';
import { ProjectItem } from '../types/project';

interface FilterProps {
  activeFilter: string;
  setactiveFilter: React.Dispatch<React.SetStateAction<string>>;
  setFiltered: React.Dispatch<React.SetStateAction<ProjectItem[]>>;
  all: ProjectItem[];
}

const FILTER_CATEGORIES = ['전체', '반응형', 'PC', 'APP'] as const;

const Filter: React.FC<FilterProps> = ({
  activeFilter,
  setactiveFilter,
  setFiltered,
  all,
}) => {
  useEffect(() => {
    if (activeFilter === '전체') {
      setFiltered(all);
      return;
    }
    const filtered = all.filter((project) => project.brand.includes(activeFilter));
    setFiltered(filtered);
  }, [activeFilter, all, setFiltered]);

  return (
    <Stack direction="row" sx={{ flexWrap: 'wrap', gap: { xs: 1.25, sm: 2 } }} className="filter-container">
      {FILTER_CATEGORIES.map((category) => {
        const isActive = activeFilter === category;
        return (
          <Button
            key={category}
            variant={isActive ? 'contained' : 'outlined'}
            onClick={() => setactiveFilter(category)}
            sx={{
              minWidth: { xs: 80, sm: 100 },
              px: { xs: 2, sm: 2.5 },
              py: 1,
              borderRadius: '10px',
              fontSize: { xs: '14px', sm: '16px' },
              fontWeight: 700,
              color: '#fff',
              borderColor: isActive ? '#8b00ff' : '#fff',
              bgcolor: isActive ? '#8b00ff' : 'transparent',
              '&:hover': {
                bgcolor: '#8b00ff',
                borderColor: '#8b00ff',
              },
            }}
          >
            {category}
          </Button>
        );
      })}
    </Stack>
  );
};

export default Filter;
