(function($){
    $.fn.touchscroll = function(options){
	    
		// Touch support detection
		var hasTouch = 'ontouchstart' in window;
		// Return immediatly if Touch no support
		if(!hasTouch){ 
		    return null;
		}
		
		// check -webkit-overflow-scrolling support detection
		var hasOverflowScrolling = typeof($("body")[0].style["-webkit-overflow-scrolling"]);
		
		// declare default options
		var settings = $.extend({
		    direction : 'xy'
		},options);
		
		//Start the jobs
			
		return this.each(function(){
								  
			var $this = $(this);
			var scrollStartPos=0;
			var overflow_direction = "";
			
			// If has -webkit-overflow-scrolling; add overflow-scrolling:touch style to the container
			if(hasOverflowScrolling !== "undefined"){
				
				if(settings.direction == 'x'){
					overflow_direction = "overflow-x";
				} else if(settings.direction == 'y') {
				    overflow_direction = "overflow-y";
				} else if(settings.direction == 'xy') {
				    overflow_direction = "overflow";
				}
				
				$this.css(overflow_direction,"scroll").css("webkitOverflowScrolling","touch");
				
				return;
			
			}
			$this.on("touchstart", function(e) {
											
				if(settings.direction == 'x'){
					
					scrollStartPos = this.scrollLeft+e.originalEvent.touches[0].pageX;
					
				}else if(settings.direction == 'y'){
					
					scrollStartPos = this.scrollTop+e.originalEvent.touches[0].pageY;
					
				}else if(settings.direction == 'xy'){
					
					scrollStartPosX = this.scrollLeft+e.originalEvent.touches[0].pageX;
					scrollStartPosY = this.scrollTop+e.originalEvent.touches[0].pageY;
					
				}else{
					
					return;
					
				}
				
			});// END ontouchstart
			
			$this.on("touchmove", function(e){
				
				event.preventDefault();
				
				if(settings.direction == 'x'){
					
					this.scrollLeft = scrollStartPos-e.originalEvent.touches[0].pageX;
					
				}else if(settings.direction == 'y'){
					
					this.scrollTop = scrollStartPos-e.originalEvent.touches[0].pageY;
					
				}else if(settings.direction == 'xy'){
					
					this.scrollLeft = scrollStartPosX-e.originalEvent.touches[0].pageX;
					this.scrollTop = scrollStartPosY-e.originalEvent.touches[0].pageY;
					
				}else{
					
					return;
					
				}
				
			});// END ontouchmove
					
		});// END each() 
		
	}; // END touchscroll plugin
})(jQuery);