$(document).ready(function () {

    $('.cruise-item').matchHeight();
    $('.cruise-item .title').matchHeight();

    $('.item-filter label').click(function () {
        $('#frm_filter').submit();
    });

    $(".datepicker").datepicker({
        dateFormat: "dd-mm-yy",
        showAnim: "clip",
        changeMonth: true,
        changeYear: true,
        minDate: 0
    });

    $('#showmenu').click(function () {
        $('#menu-main').slideToggle();
        return false;
    });
    $('#menu-main > ul > li.menu-item-has-children > a').append(' <i class="fa fa-angle-down"></i>');
    $('#menu-main > ul > li .sub-menu li a, .menu_footer ul li a').prepend('<i class="fa fa-angle-right"></i> ');
    $('.wpcf7-textarea').attr('rows', '5');
    $('input, textarea, select, button').hover(function () {
        $(this).removeClass('wpcf7-not-valid');
    }, function () {
    });

    $(document).scroll(function () {
        var top = $(this).scrollTop();
        if (top > 400) {
            $('.totop').fadeIn();
        } else {
            $('.totop').fadeOut();
        }
    });
    $('.totop').click(function () {
        $("html, body").animate({
            scrollTop: 0
        }, 500);
        return false;
    });
    var owl1 = $(".owl-single");
    var owl5 = $(".owl5");
    var owl4 = $(".owl4");
    owl1.owlCarousel({
        navigation: false,
        singleItem: true,
        slideSpeed: 500,
        autoPlay: 5000,
        pagination: true,
        navigationText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
    });
    owl5.owlCarousel({
        items: 5,
        itemsDesktop: [1199, 4],
        itemsDesktopSmall: [979, 3],
        itemsTablet: [768, 2],
        itemsMobile: [479, 1],
        navigation: true,
        pagination: false,
        autoPlay: 4000,
        responsiveRefreshRate: 100,
        navigationText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
    });
    owl4.owlCarousel({
        items: 4,
        itemsDesktop: [1199, 4],
        itemsDesktopSmall: [979, 3],
        itemsTablet: [768, 2],
        itemsMobile: [479, 1],
        navigation: true,
        pagination: false,
        autoPlay: 4000,
        responsiveRefreshRate: 100,
        navigationText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
    });

    $('.desc').each(function () {
        var desc_height = $(this).height();
        var AMENITIES_height = $(this).parent('div').next('div').height() - 20;
        if (desc_height > AMENITIES_height) {
            $(this).parent('div').next('div').css('height', desc_height + 'px');
        } else {
            $(this).css('height', AMENITIES_height + 'px');
        }
    });
    $('.itinerary_head').click(function () {
        if ($(this).hasClass('active')) {
            $(this).children('.fa').removeClass('fa-angle-up');
            $(this).children('.fa').addClass('fa-angle-down');
            $(this).removeClass('active');
        } else {
            $(this).children('.fa').removeClass('fa-angle-down');
            $(this).children('.fa').addClass('fa-angle-up');
            $(this).addClass('active');
        }
        $(this).next('.itinerary_body').slideToggle();
        return false;
    });
    $('.AMENITIES ul li').each(function () {
        $(this).prepend('<i class="fa fa-check-circle" aria-hidden="true"></i> ');
    });
    $('.price_inclusion ul li').prepend('<i class="fa fa-plus-circle" aria-hidden="true"></i> ');
    $('.price_exclusions ul li').prepend('<i class="fa fa-minus-circle" aria-hidden="true"></i> ');
    $('.cruise_policy ul li, .booking_policy ul li').prepend('<i class="fa fa-circle-o" aria-hidden="true"></i> ');
    var sync1 = $("#sync-lg");
    var sync2 = $("#sync-xs");
    sync1.owlCarousel({
        singleItem: true,
        slideSpeed: 1000,
        navigation: true,
        pagination: false,
        afterAction: syncPosition,
        responsiveRefreshRate: 200,
        navigationText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>']
    });
    sync2.owlCarousel({
        items: 6,
        itemsDesktop: [1199, 6],
        itemsDesktopSmall: [979, 5],
        itemsTablet: [768, 5],
        itemsMobile: [479, 4],
        navigation: true,
        pagination: false,
        responsiveRefreshRate: 100,
        navigationText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
        afterInit: function (el) {
            el.find(".owl-item").eq(0).addClass("synced");
        }
    });
    function syncPosition(el) {
        var current = this.currentItem;
        $("#sync-xs")
                .find(".owl-item")
                .removeClass("synced")
                .eq(current)
                .addClass("synced")
        if ($("#sync-xs").data("owlCarousel") !== undefined) {
            center(current)
        }
    }
    $("#sync-xs").on("click", ".owl-item", function (e) {
        e.preventDefault();
        var number = $(this).data("owlItem");
        sync1.trigger("owl.goTo", number);
    });
    function center(number) {
        var sync2visible = sync2.data("owlCarousel").owl.visibleItems;
        var num = number;
        var found = false;
        for (var i in sync2visible) {
            if (num === sync2visible[i]) {
                var found = true;
            }
        }
        if (found === false) {
            if (num > sync2visible[sync2visible.length - 1]) {
                sync2.trigger("owl.goTo", num - sync2visible.length + 2)
            } else {
                if (num - 1 === -1) {
                    num = 0;
                }
                sync2.trigger("owl.goTo", num);
            }
        } else if (num === sync2visible[sync2visible.length - 1]) {
            sync2.trigger("owl.goTo", sync2visible[1])
        } else if (num === sync2visible[0]) {
            sync2.trigger("owl.goTo", num - 1)
        }
    }



});



