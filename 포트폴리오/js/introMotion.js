document.addEventListener("DOMContentLoaded", function () {
    const afterText = document.querySelector('.intro-text-after');
    const beforeText = document.querySelector('.intro-text-before');
    const introBg = document.querySelector('#intro-bg');

    if (!afterText || !beforeText || !introBg) return;

    function updateIntroState() {
        const scrollY = window.scrollY;

        if (scrollY <= 200) {
            afterText.style.opacity = 0;
            beforeText.style.opacity = 1;
            introBg.style.opacity = 1;

        } else if (scrollY > 200 && scrollY <= 500) {
            const transitionProgress = (scrollY - 200) / 300;

            afterText.style.opacity = transitionProgress;
            beforeText.style.opacity = 1 - transitionProgress;
            introBg.style.opacity = 1;

        } else if (scrollY > 500 && scrollY <= 950) {
            afterText.style.opacity = 1;
            beforeText.style.opacity = 0;
            introBg.style.opacity = 1;

        } else if (scrollY > 950 && scrollY <= 1350) {
            const fadeOutProgress = (scrollY - 950) / 400;

            afterText.style.opacity = 1 - fadeOutProgress;
            beforeText.style.opacity = 0;
            introBg.style.opacity = 1 - fadeOutProgress;

        } else {
            afterText.style.opacity = 0;
            beforeText.style.opacity = 0;
            introBg.style.opacity = 0;
        }
    }

    window.addEventListener('scroll', updateIntroState);

    updateIntroState();

    requestAnimationFrame(updateIntroState);
});