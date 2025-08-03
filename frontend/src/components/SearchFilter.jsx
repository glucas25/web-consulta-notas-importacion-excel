import { useState, useEffect } from 'react';

function SearchFilter({ 
  onSearch, 
  onFilter, 
  searchPlaceholder = "Buscar...",
  filters = [],
  showClearButton = true 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState({});

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const handleFilterChange = (filterKey, value) => {
    const newFilters = {
      ...activeFilters,
      [filterKey]: value
    };
    
    if (!value) {
      delete newFilters[filterKey];
    }
    
    setActiveFilters(newFilters);
    onFilter(newFilters);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setActiveFilters({});
    onSearch('');
    onFilter({});
  };

  const hasActiveFilters = searchTerm || Object.keys(activeFilters).length > 0;

  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-body">
        <div className="row align-items-end">
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">
              <i className="fas fa-search me-2"></i>Búsqueda
            </label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="fas fa-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          {filters.map((filter) => (
            <div key={filter.key} className="col-md-2 mb-3">
              <label className="form-label fw-bold">
                <i className={`fas fa-${filter.key === 'subnivel' ? 'layer-group' : filter.key === 'curso' ? 'book' : 'users'} me-2`}></i>
                {filter.label}
              </label>
              <select
                className={`form-select ${filter.disabled ? 'bg-light text-muted' : ''}`}
                value={activeFilters[filter.key] || ''}
                onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                disabled={filter.disabled}
                style={{ transition: 'all 0.2s ease' }}
              >
                <option value="">
                  {filter.disabled ? `Selecciona ${filters.find(f => f.key === (filter.key === 'curso' ? 'subnivel' : 'curso'))?.label.toLowerCase()} primero` : filter.placeholder}
                </option>
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
          
          {showClearButton && hasActiveFilters && (
            <div className="col-md-2 mb-3">
              <label className="form-label">&nbsp;</label>
              <button
                className="btn btn-outline-danger w-100 d-block"
                onClick={clearAllFilters}
                title="Limpiar todos los filtros"
              >
                <i className="fas fa-times me-2"></i>
                Limpiar
              </button>
            </div>
          )}
        </div>
        
        {hasActiveFilters && (
          <div className="mt-2">
            <small className="text-muted">
              Filtros activos: 
              {searchTerm && <span className="badge bg-primary ms-1">Búsqueda: "{searchTerm}"</span>}
              {Object.entries(activeFilters).map(([key, value]) => {
                const filter = filters.find(f => f.key === key);
                const option = filter?.options.find(o => o.value === value);
                return (
                  <span key={key} className="badge bg-secondary ms-1">
                    {filter?.label}: {option?.label}
                  </span>
                );
              })}
            </small>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchFilter;