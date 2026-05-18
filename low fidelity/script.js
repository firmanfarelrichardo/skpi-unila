document.addEventListener('DOMContentLoaded', () => {
    const searchBar = document.getElementById('live-search');
    
    if(searchBar) {
        searchBar.addEventListener('keyup', function(e) {
            const term = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('.table-row');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if(text.includes(term)) {
                    row.style.display = 'flex';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
});
