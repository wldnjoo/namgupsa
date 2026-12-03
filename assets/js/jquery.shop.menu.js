$(function(){
	if(typeof($navi) != 'undefined') {
		

		var page   = $navi.split("_");
		var depth1 = page[0] - 1;
		var depth2 = page[1] - 1;
				
		var sub1   = depth1 + 1;
		var sub2   = depth2 + 1;
		
		var mGnbD1   = $('.total_m > ul > li:eq(' + depth1 + ')');
		var mGnbD2   = $('.total_m > ul > li:eq(' + depth1 + ') > ul > li:eq(' + depth2 + ')');
			
		if (page[1] != 0) {
			mGnbD1.addClass('open');
			mGnbD2.addClass('open');
		}
	}


	$('.total_m > ul > li.open > ul').css('display','block');
	$('.total_m > ul > li > ul > li.open > ul').css('display','block');
	$('.total_m > ul > li > ul > li > ul > li.open > ul').css('display','block');

	

	$('.total_m li.has-sub>button').on('click', function(){
		

		var element = $(this).parent('li');
		if (element.hasClass('open')) {
			element.removeClass('open');
			element.find('li').removeClass('open');
			element.find('ul').slideUp('fast');
		}
		else {
			element.addClass('open');
			element.children('ul').slideDown('fast');
			element.siblings('li').children('ul').slideUp('fast');
			element.siblings('li').removeClass('open');
			element.siblings('li').find('li').removeClass('open');
			element.siblings('li').find('ul').slideUp('fast');
		}
		return false;
	});

	
	
	

	$(".btnMenu").click(function(){
		$(".fix_bg").show();
		$("#total_m_lay").stop().animate( { right: "0" }, 200, 'easeOutExpo' );
		$("#wrapper").addClass("wra_box");
		$("#total_m_lay").after('<button type="button" class="btnMenuClose">닫기</button>').show();
		$(".fix_bg, .btnMenuClose").click(function(){
			$(".btnMenuClose").remove();
			$("#total_m_lay").stop().animate( { right: "-230px" }, 100, 'easeOutExpo' );
			$("#wrapper").removeClass("wra_box");
			$(".fix_bg").hide();
			return false;
		});
		return false;
	});

	
});
