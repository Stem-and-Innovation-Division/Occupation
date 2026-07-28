pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 368;
pubcoder.page.title = pubcoder.page.title || "7";
pubcoder.page.number = pubcoder.page.number || 7;
pubcoder.page.alias = pubcoder.page.alias || "";


var ua = navigator.userAgent.toLowerCase();
var touchDownEvent;
var touchUpEvent;
var isMobile;
var aigX = 0, aigY = 0;
var askAudioPermission = false;



/*
 * 
 * Init Action Lists
 *
 * 
 */
var obj1298_onTap_activeActionGroupIndex = -1;
var obj1298_onTap_runningActionsCount = 0;
var obj1298_onTap_loopCount = 0;
var obj379_onTap_activeActionGroupIndex = -1;
var obj379_onTap_runningActionsCount = 0;
var obj379_onTap_loopCount = 0;
var obj411_onTap_activeActionGroupIndex = -1;
var obj411_onTap_runningActionsCount = 0;
var obj411_onTap_loopCount = 0;
var obj391_onTap_activeActionGroupIndex = -1;
var obj391_onTap_runningActionsCount = 0;
var obj391_onTap_loopCount = 0;
var obj394_onTap_activeActionGroupIndex = -1;
var obj394_onTap_runningActionsCount = 0;
var obj394_onTap_loopCount = 0;
var obj397_onTap_activeActionGroupIndex = -1;
var obj397_onTap_runningActionsCount = 0;
var obj397_onTap_loopCount = 0;
var obj385_onTap_activeActionGroupIndex = -1;
var obj385_onTap_runningActionsCount = 0;
var obj385_onTap_loopCount = 0;
var obj405_onTap_activeActionGroupIndex = -1;
var obj405_onTap_runningActionsCount = 0;
var obj405_onTap_loopCount = 0;

/*
 * 
 * Init SCCounter
 *
 * 
 */
 

 $(window).on(PubCoder.Events.PageLoad, function(){
	window.eventObj = {};
	/*
	 * 
	 * Init SCAnimation
	 * 
	 * 
	 */
	

	/*
	 *
	 *   Init Shake
	 *
	 */
	window.addEventListener('shake', function () {
		
	}, false);
	
	/*
	 *
	 *   Init Masked Images
	 *
	 */
	 

 	/*
	 * 
	 * Init SCPhotogallery
	 * 
	 * 
	 */
	

 	/*
	 * 
	 * Init SCQuizMulti
	 * 
	 * 
	 */
	

 	/*
	 * 
	 * Init SCDrawer
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWPanZoom
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWMemoryGame
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCCrosswords
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCFillInTheGaps
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCTrueFalse
	 * 
	 * 
	 */
	
	
	/*
	 *
	 * Init SCMatchWordWithPicture
	 *
	 *
	 */
	

	/*
	 *
	 * Init SCEditableText
	 *
	 *
	 */
	



	if(! navigator.userAgent.match(/PubCoderHelper/i)) {
		/*
		 *
	 	 *   Action Groups
	 	 *
	 	 */
		
obj1298_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1298_onTap_activeActionGroupIndex = -1;
		$("#obj1298").trigger("obj1298_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1298) {
				console.warn("de-queueing event obj1298." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1298").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1298_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1300();
function goToPage_1300() {
	window.obj1298_onTap_runningActionsCount = obj1298_onTap_runningActionsCount + 1;

	$("#anchor55")[0].click();
	window.obj1298_onTap_runningActionsCount = window.obj1298_onTap_runningActionsCount - 1;

if (window.obj1298_onTap_runningActionsCount < 0) {
	window.obj1298_onTap_runningActionsCount = 0;
} else if (window.obj1298_onTap_runningActionsCount == 0) {
	obj1298_onTap_actionGroup1();
}
}













































};
obj1298_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1298_onTap_activeActionGroupIndex = -1;
		$("#obj1298").trigger("obj1298_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1298) {
				console.warn("de-queueing event obj1298." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1298").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1298_onTap_activeActionGroupIndex = 1;
	














































};
obj379_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj379_onTap_activeActionGroupIndex = -1;
		$("#obj379").trigger("obj379_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 379) {
				console.warn("de-queueing event obj379." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj379").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj379_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_381();
function goToPage_381() {
	window.obj379_onTap_runningActionsCount = obj379_onTap_runningActionsCount + 1;

	$("#anchor56")[0].click();
	window.obj379_onTap_runningActionsCount = window.obj379_onTap_runningActionsCount - 1;

if (window.obj379_onTap_runningActionsCount < 0) {
	window.obj379_onTap_runningActionsCount = 0;
} else if (window.obj379_onTap_runningActionsCount == 0) {
	obj379_onTap_actionGroup1();
}
}













































};
obj379_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj379_onTap_activeActionGroupIndex = -1;
		$("#obj379").trigger("obj379_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 379) {
				console.warn("de-queueing event obj379." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj379").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj379_onTap_activeActionGroupIndex = 1;
	














































};
obj411_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj411_onTap_activeActionGroupIndex = -1;
		$("#obj411").trigger("obj411_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 411) {
				console.warn("de-queueing event obj411." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj411").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj411_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj418 
hide_414();
function hide_414() {
	var selector = "#obj418";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj411_onTap_runningActionsCount = obj411_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj411_onTap_runningActionsCount = window.obj411_onTap_runningActionsCount - 1;

if (window.obj411_onTap_runningActionsCount < 0) {
	window.obj411_onTap_runningActionsCount = 0;
} else if (window.obj411_onTap_runningActionsCount == 0) {
	obj411_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_414(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj411_onTap_runningActionsCount = window.obj411_onTap_runningActionsCount - 1;

if (window.obj411_onTap_runningActionsCount < 0) {
	window.obj411_onTap_runningActionsCount = 0;
} else if (window.obj411_onTap_runningActionsCount == 0) {
	obj411_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj411 
hide_415();
function hide_415() {
	var selector = "#obj411";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj411_onTap_runningActionsCount = obj411_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj411_onTap_runningActionsCount = window.obj411_onTap_runningActionsCount - 1;

if (window.obj411_onTap_runningActionsCount < 0) {
	window.obj411_onTap_runningActionsCount = 0;
} else if (window.obj411_onTap_runningActionsCount == 0) {
	obj411_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_415(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj411_onTap_runningActionsCount = window.obj411_onTap_runningActionsCount - 1;

if (window.obj411_onTap_runningActionsCount < 0) {
	window.obj411_onTap_runningActionsCount = 0;
} else if (window.obj411_onTap_runningActionsCount == 0) {
	obj411_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj405
(function(){
	window.obj411_onTap_runningActionsCount = obj411_onTap_runningActionsCount + 1;


	var selector = "#obj405";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj411_onTap_runningActionsCount = window.obj411_onTap_runningActionsCount - 1;

if (window.obj411_onTap_runningActionsCount < 0) {
	window.obj411_onTap_runningActionsCount = 0;
} else if (window.obj411_onTap_runningActionsCount == 0) {
	obj411_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj411_onTap_runningActionsCount = window.obj411_onTap_runningActionsCount - 1;

if (window.obj411_onTap_runningActionsCount < 0) {
	window.obj411_onTap_runningActionsCount = 0;
} else if (window.obj411_onTap_runningActionsCount == 0) {
	obj411_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj418 
stopMovie_413();
function stopMovie_413() {
	window.obj411_onTap_runningActionsCount = obj411_onTap_runningActionsCount + 1;

	var myVideo = $("#obj418")[0];
	myVideo.pause();
	window.obj411_onTap_runningActionsCount = window.obj411_onTap_runningActionsCount - 1;

if (window.obj411_onTap_runningActionsCount < 0) {
	window.obj411_onTap_runningActionsCount = 0;
} else if (window.obj411_onTap_runningActionsCount == 0) {
	obj411_onTap_actionGroup1();
}
}




































};
obj411_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj411_onTap_activeActionGroupIndex = -1;
		$("#obj411").trigger("obj411_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 411) {
				console.warn("de-queueing event obj411." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj411").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj411_onTap_activeActionGroupIndex = 1;
	














































};
obj391_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj391_onTap_activeActionGroupIndex = -1;
		$("#obj391").trigger("obj391_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 391) {
				console.warn("de-queueing event obj391." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj391").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj391_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_393();
function goToPage_393() {
	window.obj391_onTap_runningActionsCount = obj391_onTap_runningActionsCount + 1;

	$("#anchor57")[0].click();
	window.obj391_onTap_runningActionsCount = window.obj391_onTap_runningActionsCount - 1;

if (window.obj391_onTap_runningActionsCount < 0) {
	window.obj391_onTap_runningActionsCount = 0;
} else if (window.obj391_onTap_runningActionsCount == 0) {
	obj391_onTap_actionGroup1();
}
}













































};
obj391_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj391_onTap_activeActionGroupIndex = -1;
		$("#obj391").trigger("obj391_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 391) {
				console.warn("de-queueing event obj391." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj391").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj391_onTap_activeActionGroupIndex = 1;
	














































};
obj394_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj394_onTap_activeActionGroupIndex = -1;
		$("#obj394").trigger("obj394_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 394) {
				console.warn("de-queueing event obj394." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj394").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj394_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_396();
function goToPage_396() {
	window.obj394_onTap_runningActionsCount = obj394_onTap_runningActionsCount + 1;

	$("#anchor58")[0].click();
	window.obj394_onTap_runningActionsCount = window.obj394_onTap_runningActionsCount - 1;

if (window.obj394_onTap_runningActionsCount < 0) {
	window.obj394_onTap_runningActionsCount = 0;
} else if (window.obj394_onTap_runningActionsCount == 0) {
	obj394_onTap_actionGroup1();
}
}













































};
obj394_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj394_onTap_activeActionGroupIndex = -1;
		$("#obj394").trigger("obj394_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 394) {
				console.warn("de-queueing event obj394." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj394").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj394_onTap_activeActionGroupIndex = 1;
	














































};
obj397_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj397_onTap_activeActionGroupIndex = -1;
		$("#obj397").trigger("obj397_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 397) {
				console.warn("de-queueing event obj397." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj397").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj397_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj420 
hide_399();
function hide_399() {
	var selector = "#obj420";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj397_onTap_runningActionsCount = obj397_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj397_onTap_runningActionsCount = window.obj397_onTap_runningActionsCount - 1;

if (window.obj397_onTap_runningActionsCount < 0) {
	window.obj397_onTap_runningActionsCount = 0;
} else if (window.obj397_onTap_runningActionsCount == 0) {
	obj397_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_399(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj397_onTap_runningActionsCount = window.obj397_onTap_runningActionsCount - 1;

if (window.obj397_onTap_runningActionsCount < 0) {
	window.obj397_onTap_runningActionsCount = 0;
} else if (window.obj397_onTap_runningActionsCount == 0) {
	obj397_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj397_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj397_onTap_activeActionGroupIndex = -1;
		$("#obj397").trigger("obj397_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 397) {
				console.warn("de-queueing event obj397." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj397").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj397_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj397 
hide_401();
function hide_401() {
	var selector = "#obj397";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj397_onTap_runningActionsCount = obj397_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj397_onTap_runningActionsCount = window.obj397_onTap_runningActionsCount - 1;

if (window.obj397_onTap_runningActionsCount < 0) {
	window.obj397_onTap_runningActionsCount = 0;
} else if (window.obj397_onTap_runningActionsCount == 0) {
	obj397_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_401(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj397_onTap_runningActionsCount = window.obj397_onTap_runningActionsCount - 1;

if (window.obj397_onTap_runningActionsCount < 0) {
	window.obj397_onTap_runningActionsCount = 0;
} else if (window.obj397_onTap_runningActionsCount == 0) {
	obj397_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj403
(function(){
	window.obj397_onTap_runningActionsCount = obj397_onTap_runningActionsCount + 1;


	var selector = "#obj403";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj397_onTap_runningActionsCount = window.obj397_onTap_runningActionsCount - 1;

if (window.obj397_onTap_runningActionsCount < 0) {
	window.obj397_onTap_runningActionsCount = 0;
} else if (window.obj397_onTap_runningActionsCount == 0) {
	obj397_onTap_actionGroup2();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj397_onTap_runningActionsCount = window.obj397_onTap_runningActionsCount - 1;

if (window.obj397_onTap_runningActionsCount < 0) {
	window.obj397_onTap_runningActionsCount = 0;
} else if (window.obj397_onTap_runningActionsCount == 0) {
	obj397_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj397_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj397_onTap_activeActionGroupIndex = -1;
		$("#obj397").trigger("obj397_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 397) {
				console.warn("de-queueing event obj397." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj397").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj397_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj385
(function(){
	window.obj397_onTap_runningActionsCount = obj397_onTap_runningActionsCount + 1;


	var selector = "#obj385";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj397_onTap_runningActionsCount = window.obj397_onTap_runningActionsCount - 1;

if (window.obj397_onTap_runningActionsCount < 0) {
	window.obj397_onTap_runningActionsCount = 0;
} else if (window.obj397_onTap_runningActionsCount == 0) {
	obj397_onTap_actionGroup3();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj397_onTap_runningActionsCount = window.obj397_onTap_runningActionsCount - 1;

if (window.obj397_onTap_runningActionsCount < 0) {
	window.obj397_onTap_runningActionsCount = 0;
} else if (window.obj397_onTap_runningActionsCount == 0) {
	obj397_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj397_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj397_onTap_activeActionGroupIndex = -1;
		$("#obj397").trigger("obj397_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 397) {
				console.warn("de-queueing event obj397." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj397").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj397_onTap_activeActionGroupIndex = 3;
	














































};
obj385_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj385_onTap_activeActionGroupIndex = -1;
		$("#obj385").trigger("obj385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 385) {
				console.warn("de-queueing event obj385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj385_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj403 
hide_387();
function hide_387() {
	var selector = "#obj403";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj385_onTap_runningActionsCount = obj385_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj385_onTap_runningActionsCount = window.obj385_onTap_runningActionsCount - 1;

if (window.obj385_onTap_runningActionsCount < 0) {
	window.obj385_onTap_runningActionsCount = 0;
} else if (window.obj385_onTap_runningActionsCount == 0) {
	obj385_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_387(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj385_onTap_runningActionsCount = window.obj385_onTap_runningActionsCount - 1;

if (window.obj385_onTap_runningActionsCount < 0) {
	window.obj385_onTap_runningActionsCount = 0;
} else if (window.obj385_onTap_runningActionsCount == 0) {
	obj385_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj385_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj385_onTap_activeActionGroupIndex = -1;
		$("#obj385").trigger("obj385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 385) {
				console.warn("de-queueing event obj385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj385_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj420
(function(){
	window.obj385_onTap_runningActionsCount = obj385_onTap_runningActionsCount + 1;


	var selector = "#obj420";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj385_onTap_runningActionsCount = window.obj385_onTap_runningActionsCount - 1;

if (window.obj385_onTap_runningActionsCount < 0) {
	window.obj385_onTap_runningActionsCount = 0;
} else if (window.obj385_onTap_runningActionsCount == 0) {
	obj385_onTap_actionGroup2();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj385_onTap_runningActionsCount = window.obj385_onTap_runningActionsCount - 1;

if (window.obj385_onTap_runningActionsCount < 0) {
	window.obj385_onTap_runningActionsCount = 0;
} else if (window.obj385_onTap_runningActionsCount == 0) {
	obj385_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj385_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj385_onTap_activeActionGroupIndex = -1;
		$("#obj385").trigger("obj385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 385) {
				console.warn("de-queueing event obj385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj385_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj397
(function(){
	window.obj385_onTap_runningActionsCount = obj385_onTap_runningActionsCount + 1;


	var selector = "#obj397";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj385_onTap_runningActionsCount = window.obj385_onTap_runningActionsCount - 1;

if (window.obj385_onTap_runningActionsCount < 0) {
	window.obj385_onTap_runningActionsCount = 0;
} else if (window.obj385_onTap_runningActionsCount == 0) {
	obj385_onTap_actionGroup3();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj385_onTap_runningActionsCount = window.obj385_onTap_runningActionsCount - 1;

if (window.obj385_onTap_runningActionsCount < 0) {
	window.obj385_onTap_runningActionsCount = 0;
} else if (window.obj385_onTap_runningActionsCount == 0) {
	obj385_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj385_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj385_onTap_activeActionGroupIndex = -1;
		$("#obj385").trigger("obj385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 385) {
				console.warn("de-queueing event obj385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj385_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj385 
hide_390();
function hide_390() {
	var selector = "#obj385";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj385_onTap_runningActionsCount = obj385_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj385_onTap_runningActionsCount = window.obj385_onTap_runningActionsCount - 1;

if (window.obj385_onTap_runningActionsCount < 0) {
	window.obj385_onTap_runningActionsCount = 0;
} else if (window.obj385_onTap_runningActionsCount == 0) {
	obj385_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_390(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj385_onTap_runningActionsCount = window.obj385_onTap_runningActionsCount - 1;

if (window.obj385_onTap_runningActionsCount < 0) {
	window.obj385_onTap_runningActionsCount = 0;
} else if (window.obj385_onTap_runningActionsCount == 0) {
	obj385_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj385_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj385_onTap_activeActionGroupIndex = -1;
		$("#obj385").trigger("obj385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 385) {
				console.warn("de-queueing event obj385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj385_onTap_activeActionGroupIndex = 4;
	














































};
obj405_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj405_onTap_activeActionGroupIndex = -1;
		$("#obj405").trigger("obj405_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 405) {
				console.warn("de-queueing event obj405." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj405").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj405_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj418
(function(){
	window.obj405_onTap_runningActionsCount = obj405_onTap_runningActionsCount + 1;


	var selector = "#obj418";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj405_onTap_runningActionsCount = window.obj405_onTap_runningActionsCount - 1;

if (window.obj405_onTap_runningActionsCount < 0) {
	window.obj405_onTap_runningActionsCount = 0;
} else if (window.obj405_onTap_runningActionsCount == 0) {
	obj405_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj405_onTap_runningActionsCount = window.obj405_onTap_runningActionsCount - 1;

if (window.obj405_onTap_runningActionsCount < 0) {
	window.obj405_onTap_runningActionsCount = 0;
} else if (window.obj405_onTap_runningActionsCount == 0) {
	obj405_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj405_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj405_onTap_activeActionGroupIndex = -1;
		$("#obj405").trigger("obj405_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 405) {
				console.warn("de-queueing event obj405." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj405").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj405_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj418 
playMovie_408();
function playMovie_408() {
	window.obj405_onTap_runningActionsCount = obj405_onTap_runningActionsCount + 1;

	var myVideo = $("#obj418")[0];
	var playFromBeginning = true;
	var waitForCompletion = false;
	var doFullscreen = false;
	if (playFromBeginning) myVideo.currentTime = 0;
	myVideo.play();
	try {
		if (doFullscreen) {
			function scheduleFullscreen(msec, tries) {
				if (typeof(tries) === "undefined") {
					tries = 1;
				} else if (tries > 5) return;

				var fn;
				if (myVideo.requestFullscreen) {
					console.warn("requestFullscreen;");
					fn = myVideo.requestFullscreen;
				} else if (myVideo.mozRequestFullScreen) {
					console.warn("mozRequestFullScreen;");
					fn = myVideo.mozRequestFullScreen;
				} else if (myVideo.webkitRequestFullscreen) {
					console.warn("webkitRequestFullscreen;");
					fn = myVideo.webkitRequestFullscreen;
				} else if (myVideo.msRequestFullscreen) {
					console.warn("msRequestFullscreen;");
					fn = myVideo.msRequestFullscreen;
				} else if (myVideo.webkitEnterFullscreen) {
					console.warn("webkitEnterFullscreen");
					fn = myVideo.webkitEnterFullscreen
				} else {
					console.warn("no fullscreen support");
					return;
				}
				if (fn == myVideo.webkitEnterFullscreen) {
					try {
						fn.call(myVideo);
					} catch (error) {
						scheduleFullscreen(1000, tries++);
					}
				} else {
					fn.call(myVideo).catch(function (err) { scheduleFullscreen(1000, tries++); });
				}
			}
			scheduleFullscreen(0);
		}
	} catch (error) {
		// do nothing, just don't go fullscreen
	}
	if (waitForCompletion) {
		var actionEnded = function() {
			this.removeEventListener('pause',arguments.callee,false);
			this.removeEventListener('ended',arguments.callee,false);
		    window.obj405_onTap_runningActionsCount = window.obj405_onTap_runningActionsCount - 1;

if (window.obj405_onTap_runningActionsCount < 0) {
	window.obj405_onTap_runningActionsCount = 0;
} else if (window.obj405_onTap_runningActionsCount == 0) {
	obj405_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj405_onTap_runningActionsCount = window.obj405_onTap_runningActionsCount - 1;

if (window.obj405_onTap_runningActionsCount < 0) {
	window.obj405_onTap_runningActionsCount = 0;
} else if (window.obj405_onTap_runningActionsCount == 0) {
	obj405_onTap_actionGroup2();
}
	}
}






































};
obj405_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj405_onTap_activeActionGroupIndex = -1;
		$("#obj405").trigger("obj405_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 405) {
				console.warn("de-queueing event obj405." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj405").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj405_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj405 
hide_409();
function hide_409() {
	var selector = "#obj405";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj405_onTap_runningActionsCount = obj405_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj405_onTap_runningActionsCount = window.obj405_onTap_runningActionsCount - 1;

if (window.obj405_onTap_runningActionsCount < 0) {
	window.obj405_onTap_runningActionsCount = 0;
} else if (window.obj405_onTap_runningActionsCount == 0) {
	obj405_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_409(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj405_onTap_runningActionsCount = window.obj405_onTap_runningActionsCount - 1;

if (window.obj405_onTap_runningActionsCount < 0) {
	window.obj405_onTap_runningActionsCount = 0;
} else if (window.obj405_onTap_runningActionsCount == 0) {
	obj405_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj405_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj405_onTap_activeActionGroupIndex = -1;
		$("#obj405").trigger("obj405_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 405) {
				console.warn("de-queueing event obj405." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj405").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj405_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj411
(function(){
	window.obj405_onTap_runningActionsCount = obj405_onTap_runningActionsCount + 1;


	var selector = "#obj411";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj405_onTap_runningActionsCount = window.obj405_onTap_runningActionsCount - 1;

if (window.obj405_onTap_runningActionsCount < 0) {
	window.obj405_onTap_runningActionsCount = 0;
} else if (window.obj405_onTap_runningActionsCount == 0) {
	obj405_onTap_actionGroup4();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj405_onTap_runningActionsCount = window.obj405_onTap_runningActionsCount - 1;

if (window.obj405_onTap_runningActionsCount < 0) {
	window.obj405_onTap_runningActionsCount = 0;
} else if (window.obj405_onTap_runningActionsCount == 0) {
	obj405_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj405_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj405_onTap_activeActionGroupIndex = -1;
		$("#obj405").trigger("obj405_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 405) {
				console.warn("de-queueing event obj405." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj405").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj405_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		




































































































/*
 *
 *   obj1298: Event Touch Down
 *
 */

$("#obj1298").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1298_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1298_onTap is still running");
	return;
}
var obj1298_onTap_runningActionsCount = 0;
var obj1298_onTap_loopCount = 0;
obj1298_onTap_actionGroup0();
});


















/*
 *
 *   obj379: Event Touch Down
 *
 */

$("#obj379").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj379_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj379_onTap is still running");
	return;
}
var obj379_onTap_runningActionsCount = 0;
var obj379_onTap_loopCount = 0;
obj379_onTap_actionGroup0();
});





































/*
 *
 *   obj411: Event Touch Down
 *
 */

$("#obj411").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj411_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj411_onTap is still running");
	return;
}
var obj411_onTap_runningActionsCount = 0;
var obj411_onTap_loopCount = 0;
obj411_onTap_actionGroup0();
});


















/*
 *
 *   obj391: Event Touch Down
 *
 */

$("#obj391").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj391_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj391_onTap is still running");
	return;
}
var obj391_onTap_runningActionsCount = 0;
var obj391_onTap_loopCount = 0;
obj391_onTap_actionGroup0();
});


















/*
 *
 *   obj394: Event Touch Down
 *
 */

$("#obj394").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj394_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj394_onTap is still running");
	return;
}
var obj394_onTap_runningActionsCount = 0;
var obj394_onTap_loopCount = 0;
obj394_onTap_actionGroup0();
});


















/*
 *
 *   obj397: Event Touch Down
 *
 */

$("#obj397").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj397_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj397_onTap is still running");
	return;
}
var obj397_onTap_runningActionsCount = 0;
var obj397_onTap_loopCount = 0;
obj397_onTap_actionGroup0();
});


















/*
 *
 *   obj385: Event Touch Down
 *
 */

$("#obj385").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj385_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj385_onTap is still running");
	return;
}
var obj385_onTap_runningActionsCount = 0;
var obj385_onTap_loopCount = 0;
obj385_onTap_actionGroup0();
});


















/*
 *
 *   obj405: Event Touch Down
 *
 */

$("#obj405").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj405_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj405_onTap is still running");
	return;
}
var obj405_onTap_runningActionsCount = 0;
var obj405_onTap_loopCount = 0;
obj405_onTap_actionGroup0();
});














		
		
		/*
		 *
	 	 *  Page is ready to be played
	 	 *
	 	 */
		XPUB.ready();
	 }
});

$(window).on(pubcoder.events.pagePlay, function() {
	$(window).trigger(pubcoder.events.pageReady);
	if (pubcoder.isInteractionObserverSupported) {
		var ob = new IntersectionObserver(function(entries) {
			$(entries).each(function (index, entry) {
				if (entry.isIntersecting) {
					$(entry.target).trigger(pubcoder.events.appear);
				} else {
					$(entry.target).trigger(pubcoder.events.disappear);
				}
			});
		}, {
			root: null,
			rootMargin: "0px",
			threshold: 0
		});
		$(".SCView").each(function (i, el) {
			ob.observe(el);
		});	
	}
	
$("#obj403").trigger('SCEventShow');
$("#obj1347").trigger('SCEventShow');
$("#obj374").trigger('SCEventShow');
$("#obj1298").trigger('SCEventShow');
$("#obj379").trigger('SCEventShow');
$("#obj382").trigger('SCEventShow');
$("#obj391").trigger('SCEventShow');
$("#obj394").trigger('SCEventShow');
$("#obj385").trigger('SCEventShow');
$("#obj405").trigger('SCEventShow');
	

});