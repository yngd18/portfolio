$(function() {
    // ページ内スクロールのスムーズ化
    $('a[href^="#"]').on('click', function(e) {
        // デフォルトのアンカーリンクの挙動を無効化
        e.preventDefault();

        // href属性を取得
        var href = $(this).attr('href');

        // targetのjQueryオブジェクトを取得
        var target;
        if (href === '#' || href === '') {
            target = $('html');
        } else {
            // もしhrefがwork-detail.html#worksのように別ファイルへのリンクなら
            // その場合はページ遷移を優先し、スムーズスクロールは行わない
            if (href.indexOf('.html') !== -1) {
                window.location.href = href;
                return;
            }
            target = $(href);
        }

        // スクロール位置を計算
        var position = target.offset().top;

        // アニメーションでスクロール
        $('html, body').animate({
            'scrollTop': position
        }, 600); // スクロール速度（ミリ秒）
    });

    // HeroセクションのH1テキスト分割アニメーション
    function animateHeroText() {
        var heroH1 = $('.hero h1');
        var text = heroH1.html(); // HTMLコンテンツを取得（<br>タグを維持するため）
        var words = text.split(/(\s+|<br>)/); // スペースと<br>タグで分割

        heroH1.empty(); // H1の内容を一度クリア
        $.each(words, function(i, word) {
            if (word === '<br>') {
                heroH1.append('<br>');
            } else if (word.trim() !== '') {
                // 空白文字でない場合のみspanで囲む
                heroH1.append('<span class="hero-word">' + word + '</span>');
            }
        });

        // 各単語に遅延を付けて'animated'クラスを付与
        $('.hero-word').each(function(i) {
            var $this = $(this);
            setTimeout(function() {
                $this.addClass('animated');
            }, i * 300); // 80ミリ秒ずつ遅延
        });
    }

    // Heroテキストアニメーションを実行 (ページロードから少し遅れて開始)
    setTimeout(animateHeroText, 300);


    // スクロール時のフェードインアニメーション
    var fadeInElements = $('.fade-in');

    $(window).on('scroll', function() {
        fadeInElements.each(function() {
            var target = $(this);
            var targetPosition = target.offset().top;
            var scroll = $(window).scrollTop();
            var windowHeight = $(window).height();

            // adjust = 0 で要素のトップが画面に入ったら表示
            // adjustを調整することで、要素が画面のどの位置で表示されるかをコントロール
            var adjust = 100; // 例: 画面の下から100pxの位置で表示開始

            if (scroll > targetPosition - windowHeight + adjust && !target.hasClass('is-visible')) {
                target.addClass('is-visible');
            }
            // else {
            //     // 画面外に出たら非表示に戻す場合（繰り返したい場合）
            //     // target.removeClass('is-visible');
            // }
        });
    });

    // ページロード時にも一度チェック（スクロールしないと表示されない要素対策）
    $(window).trigger('scroll');
});