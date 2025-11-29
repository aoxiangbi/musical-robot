// 图片点击放大功能
document.addEventListener('DOMContentLoaded', function() {
    // Update selector to match new HTML structure
    const images = document.querySelectorAll('.intro-card img');
    const body = document.body;
    
    // 创建遮罩层
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    body.appendChild(overlay);
    
    images.forEach(img => {
        img.addEventListener('click', function() {
            this.classList.toggle('fullscreen');
            overlay.classList.toggle('active');
        });
    });
    
    // 点击遮罩层关闭放大图片
    overlay.addEventListener('click', function() {
        const fullscreenImg = document.querySelector('.fullscreen');
        if (fullscreenImg) {
            fullscreenImg.classList.remove('fullscreen');
        }
        this.classList.remove('active');
    });
    
    // ESC键关闭放大图片
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const fullscreenImg = document.querySelector('.fullscreen');
            if (fullscreenImg) {
                fullscreenImg.classList.remove('fullscreen');
                overlay.classList.remove('active');
            }
        }
    });
});
