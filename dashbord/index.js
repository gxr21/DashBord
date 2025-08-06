document.addEventListener('DOMContentLoaded', () => {
    // عنصر اختيار الشهر
    const monthSelector = document.getElementById('month-select');
    const homeworkItems = document.querySelectorAll('.homework-item');

    // ربط حدث تغيير على عنصر اختيار الشهر
    monthSelector.addEventListener('change', (event) => {
        const selectedMonth = event.target.value; // الشهر المختار
        const selectedMonthName = monthSelector.options[monthSelector.selectedIndex].text;

        // إظهار أو إخفاء الواجبات بناءً على الشهر
        homeworkItems.forEach(item => {
            const dateText = item.querySelector('.fa-calendar-alt + span').textContent.trim();
            const itemMonth = dateText.split('/')[1]; // استخراج الشهر من التاريخ
            
            if (itemMonth === selectedMonth) {
                item.style.display = 'flex'; // إظهار الواجب
            } else {
                item.style.display = 'none'; // إخفاء الواجب
            }
        });

        console.log(`تم اختيار الشهر: ${selectedMonthName}`);
    });
});
