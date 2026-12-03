var dep1;
var dep2;

jQuery(function($){
	

	$('.notice').each(function () {
		var $notice = $(this);
		var $tabs = $notice.find('.tabs > li');
		var $panels = $notice.find('.tabbox > ul > li');
		function selectTab(index) {
			$tabs.removeClass('on').attr({'aria-selected': 'false', tabindex: -1});
			$tabs.eq(index).addClass('on').attr({'aria-selected': 'true', tabindex: 0});
			$panels.hide().attr('aria-hidden', 'true').eq(index).show().attr('aria-hidden', 'false');
			$notice.find('.tab > a.more').attr('href', $tabs.eq(index).attr('data-more'));
		}
		$notice.find('.tabs').attr('role', 'tablist');
		$tabs.attr('role', 'tab').on('click', function () { selectTab($tabs.index(this)); });
		$tabs.on('keydown', function (event) {
			var index = $tabs.index(this);
			if (event.which === 37 || event.which === 39) {
				event.preventDefault();
				index = (index + (event.which === 39 ? 1 : -1) + $tabs.length) % $tabs.length;
				selectTab(index); $tabs.eq(index).focus();
			} else if (event.which === 13 || event.which === 32) {
				event.preventDefault(); selectTab(index);
			}
		});
		$panels.attr('role', 'tabpanel');
		selectTab(0);
	});
	

	var $openMenu = $(".cm-top-menu");

	$openMenu.find(".snb").each(function  () {
		$(this).find(".over").click(function  () {
			$(this).toggleClass("open");
			$(this).siblings(".snb_con").toggle();

			return false;
		});
		

		if ( $(this).is(".snb1") ) {
			$(this).find(".snb_con").find("li").eq(dep1-1).addClass("on");
		}else {
			$(this).find(".snb_con").find("li").eq(dep2-1).addClass("on");
		}
	});

	$(".snb").mouseleave(function  () {
		if ( $(this).find(".snb_con").css("display") == "block" ) {
			$(this).find(".over").removeClass("open");
			$(this).find(".snb_con").hide();
		}
	});



	


	

	

	
	

	

	

	
	

	function get_submenu_height(){
		var menu_height = null;
		
		$('#full_dropdown #main_menu > li').each(function(){
			var submenu_height = null; 
			
			

			submenu_height = $(this).find('ul').height();
			if(submenu_height > menu_height){
	        	menu_height = submenu_height;
			}
			
			
			
		});
		
		

		menu_height = menu_height + 120;
		 
		return menu_height;
		
	}	
		    
	function init_full_dropdown(){
		var sub_height = get_submenu_height();
		$('#full_dropdown #main_menu').hoverIntent({
			timeout: 300, 

			over:function(){
				$(this).parent().stop().animate({'height':sub_height});
				$(this).stop().animate({'height':sub_height});
				$('#full_dropdown #main_menu ul').css('visibility', 'visible').stop().animate({'height':sub_height});
			},
			out:function(){
				$(this).parent().stop().animate({'height':'80px'});
				$(this).stop().animate({'height':'80px'});
				$('#full_dropdown #main_menu ul').stop().css('visibility','hidden');
			}
		});
		
		

		$('#full_dropdown #main_menu li').hover(function(){
			$(this).addClass('active');
		},function(){
			$(this).removeClass('active');
		});
		
	}
	init_full_dropdown();

	

	

	

	$('#main_menu > li > a').not('#main_menu > li.menu03 > a').click(function(){
		if($(this).siblings('ul').find('li').size() > 0){
			if($(window).width() > 959){
				new_link =  $(this).siblings('ul').find('li:first-child > a').attr('href');
				window.location.href = new_link;
				return false;
			}
		}
	})




	

	

	

	

	

	


	

	

	

	

	

	

	


	

	

	

	


	

	


	

	



  var vswiper = new Swiper('#visual_wrap', {
    effect: 'fade',
    spaceBetween: 0,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    loop: false,
    rewind:true,
    slidesPerView: 1,      

    loopedSlides: 2,
    speed: 800,
    pagination: {
        el: '.v_pagination',
        clickable: true,
        renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + "</span>";
      },
    },

    navigation: {   

      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    scrollbar: {
      el: ".main_visual .swiper-scrollbar",
      hide: false,
    },
  }); 
	
  

  var swiper = new Swiper(".popup", {
    loop: true,
    navigation: {
      nextEl: ".pop_arrow .swiper-button-next",
      prevEl: ".pop_arrow .swiper-button-prev",
    },
    spaceBetween: 0,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
  });

  

  var swiper = new Swiper(".gallery", {
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    loop: true,

    breakpoints: {
      480: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      1300: {
        slidesPerView: 1,
        spaceBetween: 30,
      },
    },
  });

  

  var swiper = new Swiper(".dayinfo", {
    direction: "vertical",
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    loop: true,
    observer: true,
    observeParents: true,
  });
















});
