export default function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;
  
    const pages = [];
    const showAround = 2;
  
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - showAround && i <= currentPage + showAround)
      ) {
        pages.push(i);
      } else if (
        i === currentPage - showAround - 1 ||
        i === currentPage + showAround + 1
      ) {
        pages.push("...");
      }
    }
  
    // Remove duplicate "..."
    const deduped = pages.filter((p, i) => !(p === "..." && pages[i - 1] === "..."));
  
    return (
      <div className="flex items-center justify-center gap-2 mt-10">
  
        {/* Prev */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded-xl text-sm font-semibold transition"
          style={{
            backgroundColor: "#ffffff",
            color: currentPage === 1 ? "#CBD5E0" : "#1A3C34",
            border: "1px solid #e2e8f0",
            cursor: currentPage === 1 ? "not-allowed" : "pointer",
          }}
        >
          ← Prev
        </button>
  
        {/* Page Numbers */}
        {deduped.map((page, i) =>
          page === "..." ? (
            <span key={`dots-${i}`} className="px-2 text-sm" style={{ color: "#A0AEC0" }}>
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className="w-10 h-10 rounded-xl text-sm font-bold transition"
              style={{
                backgroundColor: page === currentPage ? "#1A3C34" : "#ffffff",
                color: page === currentPage ? "#ffffff" : "#4A5568",
                border: `1px solid ${page === currentPage ? "#1A3C34" : "#e2e8f0"}`,
              }}
            >
              {page}
            </button>
          )
        )}
  
        {/* Next */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 rounded-xl text-sm font-semibold transition"
          style={{
            backgroundColor: "#ffffff",
            color: currentPage === totalPages ? "#CBD5E0" : "#1A3C34",
            border: "1px solid #e2e8f0",
            cursor: currentPage === totalPages ? "not-allowed" : "pointer",
          }}
        >
          Next →
        </button>
  
        {/* Page info */}
        <span className="text-sm ml-2" style={{ color: "#718096" }}>
          Page {currentPage} of {totalPages}
        </span>
      </div>
    );
  }