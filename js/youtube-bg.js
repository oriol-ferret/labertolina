// Video presentacio amb Youtube API
defineYouTubeAPI();

function defineYouTubeAPI() {
    if (window.YT && window.YT.Player) {
        onYouTubeIframeAPIReady();
        return;
    }
    var tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    var firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
}

function onYouTubeIframeAPIReady() {
    var container = document.querySelector('.video-container');
    if (!container) return;
    container.innerHTML = '<div id="yt-bg-player"></div>';
    var player = new YT.Player('yt-bg-player', {
        height: '100%',
        width: '100%',
        videoId: 'ZdLVNVDOpCY', // ID del video de YouTube
        playerVars: {
            autoplay: 1,
            controls: 0,
            showinfo: 0,
            modestbranding: 1,
            rel: 0,
            loop: 1,
            mute: 1,
            playlist: 'ZdLVNVDOpCY', // Loop de video
            fs: 0,
            cc_load_policy: 0,
            iv_load_policy: 3,
            autohide: 1,
            disablekb: 1,
            playsinline: 1
        },
        events: {
            onReady: function(event) {
                event.target.mute();
                event.target.playVideo();
            }
        }
    });
}
