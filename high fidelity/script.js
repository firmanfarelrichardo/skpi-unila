document.addEventListener('DOMContentLoaded', () => {
    
    // Live Search and Filter Logic
    const searchInput = document.getElementById('live-search');
    const categoryFilter = document.getElementById('category-filter');
    const tableBody = document.getElementById('kegiatan-table-body');
    const noResults = document.getElementById('no-results');

    if (searchInput && categoryFilter && tableBody) {
        const rows = tableBody.querySelectorAll('.data-row');

        function filterTable() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            const categoryValue = categoryFilter.value;
            let visibleCount = 0;

            rows.forEach(row => {
                // Get the text content of the activity name column
                const activityName = row.querySelector('.activity-name').textContent.toLowerCase();
                const rowCategory = row.getAttribute('data-category');

                // Check matches
                const matchesSearch = activityName.includes(searchTerm);
                const matchesCategory = categoryValue === 'all' || rowCategory === categoryValue;

                if (matchesSearch && matchesCategory) {
                    row.style.display = '';
                    visibleCount++;
                } else {
                    row.style.display = 'none';
                }
            });

            // Toggle empty state visibility
            if (visibleCount === 0) {
                noResults.style.display = 'block';
                tableBody.style.display = 'none';
            } else {
                noResults.style.display = 'none';
                tableBody.style.display = '';
            }
        }

        // Add event listeners
        searchInput.addEventListener('keyup', filterTable);
        categoryFilter.addEventListener('change', filterTable);
    }
    
    // Hamburger Menu Logic
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sidebar = document.querySelector('.sidebar');
    
    if (hamburgerMenu && sidebar) {
        // Create overlay element
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);
        
        const toggleSidebar = () => {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('active');
        };
        
        hamburgerMenu.addEventListener('click', toggleSidebar);
        overlay.addEventListener('click', toggleSidebar);
    }
});
