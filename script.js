$(document).ready(function(){

    $("#button").hover(function(){
        $(".container1").toggleClass("color");
    });

    $('.hilang').click(function() {
        $('#target').fadeOut('normal');
    });

    $('.muncul').click(function() {
        $('#target').fadeIn('normal');
    });

    $('.fd-to').click(function() {
        $('#target').fadeTo('fast', 0.5);
    });

    $('.fd-to1').click(function() {
        $('#target').fadeTo(1000, 1);
    });

    $('#go').click(function() {
        var dest = parseInt($('#block').css('margin-left').replace('px', ''), 10) + 100;
        if (dest > 500) {
            $('#block').animate({
                marginLeft: '10px'
            }, 500);
        } else {
            $('#block').animate({
                marginLeft: dest + 'px'
            }, 500);
        }
    });

    $('.page3-toggle button').click(function() {
        $('.page3-toggle p').toggle();
    });
});
