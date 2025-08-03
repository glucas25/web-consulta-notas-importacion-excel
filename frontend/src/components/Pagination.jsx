import { useState, useEffect } from 'react';

function Pagination({ 
  items, 
  itemsPerPage = 10, 
  onPageChange,
  className = "" 
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(items.length / itemsPerPage);

  // Resetear a la primera página cuando cambian los items filtrados
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = items.slice(startIndex, endIndex);
    
    onPageChange({
      currentItems,
      currentPage,
      totalPages,
      startIndex,
      endIndex: Math.min(endIndex, items.length)
    });
  }, [currentPage, items, itemsPerPage]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); 
         i <= Math.min(totalPages - 1, currentPage + delta); 
         i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  if (totalPages <= 1) return null;

  return (
    <div className={`d-flex justify-content-between align-items-center flex-wrap ${className}`} style={{ minHeight: '60px' }}>
      <div className="text-muted mb-2 mb-md-0">
        <i className="fas fa-info-circle me-2"></i>
        Mostrando <strong>{((currentPage - 1) * itemsPerPage) + 1}</strong> - <strong>{Math.min(currentPage * itemsPerPage, items.length)}</strong> de <strong>{items.length}</strong> elementos
      </div>
      
      <nav aria-label="Paginación">
        <ul className="pagination mb-0">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              title="Página anterior"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
          </li>
          
          {getVisiblePages().map((page, index) => (
            <li key={index} className={`page-item ${page === currentPage ? 'active' : ''} ${page === '...' ? 'disabled' : ''}`}>
              {page === '...' ? (
                <span className="page-link">...</span>
              ) : (
                <button 
                  className="page-link" 
                  onClick={() => goToPage(page)}
                  title={`Ir a la página ${page}`}
                >
                  {page}
                </button>
              )}
            </li>
          ))}
          
          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              title="Página siguiente"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Pagination;