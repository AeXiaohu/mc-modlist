import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Mod } from '../types/mod';
import { mockMods, mockCategories, mockVersions } from '../services/mockData';

interface ModState {
  mods: Mod[];
  filteredMods: Mod[];
  categories: any[];
  versions: any[];
  loading: boolean;
  error: string | null;
  filters: {
    category: string | null;
    version: string | null;
    sortBy: string;
    searchQuery: string;
  };
}

const initialState: ModState = {
  mods: [],
  filteredMods: [],
  categories: mockCategories,
  versions: mockVersions,
  loading: false,
  error: null,
  filters: {
    category: null,
    version: null,
    sortBy: 'downloadCount',
    searchQuery: '',
  },
};

export const fetchMods = createAsyncThunk('mods/fetchMods', async () => {
  // 模拟API调用
  return new Promise<Mod[]>((resolve) => {
    setTimeout(() => {
      resolve(mockMods);
    }, 500);
  });
});

const modSlice = createSlice({
  name: 'mods',
  initialState,
  reducers: {
    setCategoryFilter: (state, action: PayloadAction<string | null>) => {
      state.filters.category = action.payload;
      applyFilters(state);
    },
    setVersionFilter: (state, action: PayloadAction<string | null>) => {
      state.filters.version = action.payload;
      applyFilters(state);
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.filters.sortBy = action.payload;
      applyFilters(state);
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
      applyFilters(state);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMods.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMods.fulfilled, (state, action) => {
        state.loading = false;
        state.mods = action.payload;
        state.filteredMods = action.payload;
        applyFilters(state);
      })
      .addCase(fetchMods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch mods';
      });
  },
});

function applyFilters(state: ModState) {
  let filtered = [...state.mods];

  // 应用分类筛选
  if (state.filters.category) {
    filtered = filtered.filter(mod => mod.category === state.filters.category);
  }

  // 应用版本筛选
  if (state.filters.version) {
    filtered = filtered.filter(mod => mod.minecraftVersion === state.filters.version);
  }

  // 应用搜索
  if (state.filters.searchQuery) {
    const query = state.filters.searchQuery.toLowerCase();
    filtered = filtered.filter(mod => 
      mod.name.toLowerCase().includes(query) ||
      mod.author.toLowerCase().includes(query) ||
      mod.description.toLowerCase().includes(query)
    );
  }

  // 应用排序
  switch (state.filters.sortBy) {
    case 'downloadCount':
      filtered.sort((a, b) => b.downloadCount - a.downloadCount);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'lastUpdate':
      filtered.sort((a, b) => new Date(b.lastUpdate).getTime() - new Date(a.lastUpdate).getTime());
      break;
    default:
      break;
  }

  state.filteredMods = filtered;
}

export const { setCategoryFilter, setVersionFilter, setSortBy, setSearchQuery } = modSlice.actions;
export default modSlice.reducer;
