const items = document.querySelectorAll('.work-item');

items.forEach(item => {
    const thumb = item.querySelector('.work-thumbnail');
    if (!thumb) return;

    const lineStyle = 'position:absolute;background:#000;z-index:5;pointer-events:none;';

    const top = document.createElement('div');
    top.style.cssText = lineStyle + 'top:0;left:0;height:2px;width:0;transition:width 0.15s linear;';

    const right = document.createElement('div');
    right.style.cssText = lineStyle + 'top:0;right:0;width:2px;height:0;transition:height 0.15s linear;';

    const bottom = document.createElement('div');
    bottom.style.cssText = lineStyle + 'bottom:0;right:0;height:2px;width:0;transition:width 0.15s linear;';

    const left = document.createElement('div');
    left.style.cssText = lineStyle + 'bottom:0;left:0;width:2px;height:0;transition:height 0.15s linear;';

    thumb.appendChild(top);
    thumb.appendChild(right);
    thumb.appendChild(bottom);
    thumb.appendChild(left);

    function draw() {
        top.style.transitionDelay = '0s';
        right.style.transitionDelay = '0.15s';
        bottom.style.transitionDelay = '0.3s';
        left.style.transitionDelay = '0.45s';
        top.style.width = '100%';
        right.style.height = '100%';
        bottom.style.width = '100%';
        left.style.height = '100%';
    }

    function erase() {
        left.style.transitionDelay = '0s';
        bottom.style.transitionDelay = '0.15s';
        right.style.transitionDelay = '0.3s';
        top.style.transitionDelay = '0.45s';
        left.style.height = '0';
        bottom.style.width = '0';
        right.style.height = '0';
        top.style.width = '0';
    }

    item.addEventListener('mouseenter', draw);
    item.addEventListener('mouseleave', erase);

    item.addEventListener('click', (e) => {
        const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        if (!isTouch) return;

        const href = item.getAttribute('href');
        if (!href) return;

        e.preventDefault();
        draw();
        setTimeout(() => {
            window.location.href = href;
        }, 650);
    });
});
