$(document).ready(function(){

    $("#button").hover(function(){
        $(".container1").toggleClass("color");
    });

    $('.hilang').click(function() {
        $('#target').fadeOut('normal');
        $('.page1-hero-img').fadeTo('normal', 0);
    });

    $('.muncul').click(function() {
        $('#target').fadeTo('normal', 1);
        $('.page1-hero-img').fadeTo('normal', 1);
    });

    $('.fd-to').click(function() {
        $('#target').fadeTo('fast', 0.5);
        $('.page1-hero-img').fadeTo('fast', 0.5);
    });

    $('#go').click(function() {
        var $cat = $('#page2-cat');
        var $mouse = $('#page2-mouse');
        if (!$cat.length || !$mouse.length) {
            return;
        }
        var curRight = parseInt($cat.css('right'), 10);
        var curLeft = parseInt($mouse.css('left'), 10);
        if (isNaN(curRight)) {
            curRight = 40;
        }
        if (isNaN(curLeft)) {
            curLeft = 500;
        }
        var nextRight = curRight + 100;
        var nextLeft = curLeft - 100;
        if (nextRight > 500) {
            $cat.animate({ right: '40px' }, 500);
            $mouse.animate({ left: '500px' }, 500);
        } else {
            $cat.animate({ right: nextRight + 'px' }, 500);
            $mouse.animate({ left: nextLeft + 'px' }, 500);
        }
    });

    $('.page3-cat-btn').click(function() {
        $('.page3-no-cat').toggle();
        $('.page3-single-cat').toggle();
    });

    $('body.page4 .title').click(function() {
        $(this).parents('.week').find('.content').slideToggle();
    });
});
