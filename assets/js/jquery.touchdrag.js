jQuery(document).ready(function($){

	/***********************************************/
	/* SUBMENU OVERFLOW TOUCH SCROLL */
	/***********************************************/
	if($(window).width() < 1300){
		$('.snb').touchscroll({direction:'x'});
		pibs_touchscroll_init('.snb');
		var chkts = "yes";		
	}else{
		var chkts = "no";
	}
	$(window).resize(function(){
		if($(window).width() < 1300 && chkts == "no"){
			$('.snb').touchscroll({direction:'x'});
			pibs_touchscroll_init('.snb');
			chkts = "yes";
		}
	}).resize();

	function pibs_touchscroll_init(menu_id){ 
		// init menu width
		var menu_width = 0;
		$(menu_id+' ul li').each(function() {
			menu_width += $(this).outerWidth();
		});  
		$(menu_id+' ul').width(menu_width+70); // 4px to avoid bugs on some devices (eg note3 ) 
			  
		//check if active item is visible on the screen
		// if not visible scrollLeft to the current item position
		if($(menu_id+' ul .over').length > 0){
			var current_item_width = $(menu_id+' ul a.over').parent("li").outerWidth() ;
			var current_item_pos = $(menu_id+' ul a.over').parent("li").offset().left + current_item_width; 
		  
			if(current_item_pos >= $(window).width()){
			   $(menu_id).scrollLeft($(menu_id+' ul a.over').parent("li").offset().left);
			}		  
		}

		if($(menu_id+' > ul > .over').length > 0){
			var current_item_width = $(menu_id+' ul a.over').parent("li").outerWidth() ;
			var current_item_pos = $(menu_id+' ul a.over').parent("li").offset().left + current_item_width; 
		  
			if(current_item_pos >= $(window).width()){
			   $(menu_id).scrollLeft($(menu_id+' ul a.over').parent("li").offset().left);
			}		  
		}
		  
		if($(menu_id+' ul .over').length > 0){
			var current_item_width = $(menu_id+' ul a.over').parent("li").outerWidth() ;
			var current_item_pos = $(menu_id+' ul a.over').parent("li").offset().left + current_item_width; 
		  
			if(current_item_pos >= $(window).width()){
			   $(menu_id).scrollLeft($(menu_id+' ul a.over').parent("li").offset().left);
			}		  
		}
	}
});