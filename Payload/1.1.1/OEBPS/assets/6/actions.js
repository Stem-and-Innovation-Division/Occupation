pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 312;
pubcoder.page.title = pubcoder.page.title || "6";
pubcoder.page.number = pubcoder.page.number || 6;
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
var obj1292_onTap_activeActionGroupIndex = -1;
var obj1292_onTap_runningActionsCount = 0;
var obj1292_onTap_loopCount = 0;
var obj323_onTap_activeActionGroupIndex = -1;
var obj323_onTap_runningActionsCount = 0;
var obj323_onTap_loopCount = 0;
var obj329_onTap_activeActionGroupIndex = -1;
var obj329_onTap_runningActionsCount = 0;
var obj329_onTap_loopCount = 0;
var obj355_onTap_activeActionGroupIndex = -1;
var obj355_onTap_runningActionsCount = 0;
var obj355_onTap_loopCount = 0;
var obj335_onTap_activeActionGroupIndex = -1;
var obj335_onTap_runningActionsCount = 0;
var obj335_onTap_loopCount = 0;
var obj338_onTap_activeActionGroupIndex = -1;
var obj338_onTap_runningActionsCount = 0;
var obj338_onTap_loopCount = 0;
var obj341_onTap_activeActionGroupIndex = -1;
var obj341_onTap_runningActionsCount = 0;
var obj341_onTap_loopCount = 0;
var obj349_onTap_activeActionGroupIndex = -1;
var obj349_onTap_runningActionsCount = 0;
var obj349_onTap_loopCount = 0;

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
		
obj1292_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1292_onTap_activeActionGroupIndex = -1;
		$("#obj1292").trigger("obj1292_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1292) {
				console.warn("de-queueing event obj1292." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1292").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1292_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1294();
function goToPage_1294() {
	window.obj1292_onTap_runningActionsCount = obj1292_onTap_runningActionsCount + 1;

	$("#anchor48")[0].click();
	window.obj1292_onTap_runningActionsCount = window.obj1292_onTap_runningActionsCount - 1;

if (window.obj1292_onTap_runningActionsCount < 0) {
	window.obj1292_onTap_runningActionsCount = 0;
} else if (window.obj1292_onTap_runningActionsCount == 0) {
	obj1292_onTap_actionGroup1();
}
}













































};
obj1292_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1292_onTap_activeActionGroupIndex = -1;
		$("#obj1292").trigger("obj1292_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1292) {
				console.warn("de-queueing event obj1292." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1292").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1292_onTap_activeActionGroupIndex = 1;
	














































};
obj323_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj323_onTap_activeActionGroupIndex = -1;
		$("#obj323").trigger("obj323_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 323) {
				console.warn("de-queueing event obj323." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj323").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj323_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_325();
function goToPage_325() {
	window.obj323_onTap_runningActionsCount = obj323_onTap_runningActionsCount + 1;

	$("#anchor49")[0].click();
	window.obj323_onTap_runningActionsCount = window.obj323_onTap_runningActionsCount - 1;

if (window.obj323_onTap_runningActionsCount < 0) {
	window.obj323_onTap_runningActionsCount = 0;
} else if (window.obj323_onTap_runningActionsCount == 0) {
	obj323_onTap_actionGroup1();
}
}













































};
obj323_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj323_onTap_activeActionGroupIndex = -1;
		$("#obj323").trigger("obj323_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 323) {
				console.warn("de-queueing event obj323." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj323").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj323_onTap_activeActionGroupIndex = 1;
	














































};
obj329_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj329_onTap_activeActionGroupIndex = -1;
		$("#obj329").trigger("obj329_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 329) {
				console.warn("de-queueing event obj329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj329_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj347 
hide_331();
function hide_331() {
	var selector = "#obj347";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj329_onTap_runningActionsCount = obj329_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj329_onTap_runningActionsCount = window.obj329_onTap_runningActionsCount - 1;

if (window.obj329_onTap_runningActionsCount < 0) {
	window.obj329_onTap_runningActionsCount = 0;
} else if (window.obj329_onTap_runningActionsCount == 0) {
	obj329_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_331(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj329_onTap_runningActionsCount = window.obj329_onTap_runningActionsCount - 1;

if (window.obj329_onTap_runningActionsCount < 0) {
	window.obj329_onTap_runningActionsCount = 0;
} else if (window.obj329_onTap_runningActionsCount == 0) {
	obj329_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj329_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj329_onTap_activeActionGroupIndex = -1;
		$("#obj329").trigger("obj329_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 329) {
				console.warn("de-queueing event obj329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj329_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj364
(function(){
	window.obj329_onTap_runningActionsCount = obj329_onTap_runningActionsCount + 1;


	var selector = "#obj364";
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
					window.obj329_onTap_runningActionsCount = window.obj329_onTap_runningActionsCount - 1;

if (window.obj329_onTap_runningActionsCount < 0) {
	window.obj329_onTap_runningActionsCount = 0;
} else if (window.obj329_onTap_runningActionsCount == 0) {
	obj329_onTap_actionGroup2();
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
				window.obj329_onTap_runningActionsCount = window.obj329_onTap_runningActionsCount - 1;

if (window.obj329_onTap_runningActionsCount < 0) {
	window.obj329_onTap_runningActionsCount = 0;
} else if (window.obj329_onTap_runningActionsCount == 0) {
	obj329_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj329_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj329_onTap_activeActionGroupIndex = -1;
		$("#obj329").trigger("obj329_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 329) {
				console.warn("de-queueing event obj329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj329_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj341
(function(){
	window.obj329_onTap_runningActionsCount = obj329_onTap_runningActionsCount + 1;


	var selector = "#obj341";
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
					window.obj329_onTap_runningActionsCount = window.obj329_onTap_runningActionsCount - 1;

if (window.obj329_onTap_runningActionsCount < 0) {
	window.obj329_onTap_runningActionsCount = 0;
} else if (window.obj329_onTap_runningActionsCount == 0) {
	obj329_onTap_actionGroup3();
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
				window.obj329_onTap_runningActionsCount = window.obj329_onTap_runningActionsCount - 1;

if (window.obj329_onTap_runningActionsCount < 0) {
	window.obj329_onTap_runningActionsCount = 0;
} else if (window.obj329_onTap_runningActionsCount == 0) {
	obj329_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj329_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj329_onTap_activeActionGroupIndex = -1;
		$("#obj329").trigger("obj329_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 329) {
				console.warn("de-queueing event obj329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj329_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj329 
hide_334();
function hide_334() {
	var selector = "#obj329";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj329_onTap_runningActionsCount = obj329_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj329_onTap_runningActionsCount = window.obj329_onTap_runningActionsCount - 1;

if (window.obj329_onTap_runningActionsCount < 0) {
	window.obj329_onTap_runningActionsCount = 0;
} else if (window.obj329_onTap_runningActionsCount == 0) {
	obj329_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_334(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj329_onTap_runningActionsCount = window.obj329_onTap_runningActionsCount - 1;

if (window.obj329_onTap_runningActionsCount < 0) {
	window.obj329_onTap_runningActionsCount = 0;
} else if (window.obj329_onTap_runningActionsCount == 0) {
	obj329_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj329_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj329_onTap_activeActionGroupIndex = -1;
		$("#obj329").trigger("obj329_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 329) {
				console.warn("de-queueing event obj329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj329_onTap_activeActionGroupIndex = 4;
	














































};
obj355_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj355_onTap_activeActionGroupIndex = -1;
		$("#obj355").trigger("obj355_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 355) {
				console.warn("de-queueing event obj355." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj355").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj355_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj362 
hide_358();
function hide_358() {
	var selector = "#obj362";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj355_onTap_runningActionsCount = obj355_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj355_onTap_runningActionsCount = window.obj355_onTap_runningActionsCount - 1;

if (window.obj355_onTap_runningActionsCount < 0) {
	window.obj355_onTap_runningActionsCount = 0;
} else if (window.obj355_onTap_runningActionsCount == 0) {
	obj355_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_358(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj355_onTap_runningActionsCount = window.obj355_onTap_runningActionsCount - 1;

if (window.obj355_onTap_runningActionsCount < 0) {
	window.obj355_onTap_runningActionsCount = 0;
} else if (window.obj355_onTap_runningActionsCount == 0) {
	obj355_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj355 
hide_359();
function hide_359() {
	var selector = "#obj355";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj355_onTap_runningActionsCount = obj355_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj355_onTap_runningActionsCount = window.obj355_onTap_runningActionsCount - 1;

if (window.obj355_onTap_runningActionsCount < 0) {
	window.obj355_onTap_runningActionsCount = 0;
} else if (window.obj355_onTap_runningActionsCount == 0) {
	obj355_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_359(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj355_onTap_runningActionsCount = window.obj355_onTap_runningActionsCount - 1;

if (window.obj355_onTap_runningActionsCount < 0) {
	window.obj355_onTap_runningActionsCount = 0;
} else if (window.obj355_onTap_runningActionsCount == 0) {
	obj355_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj349
(function(){
	window.obj355_onTap_runningActionsCount = obj355_onTap_runningActionsCount + 1;


	var selector = "#obj349";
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
					window.obj355_onTap_runningActionsCount = window.obj355_onTap_runningActionsCount - 1;

if (window.obj355_onTap_runningActionsCount < 0) {
	window.obj355_onTap_runningActionsCount = 0;
} else if (window.obj355_onTap_runningActionsCount == 0) {
	obj355_onTap_actionGroup1();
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
				window.obj355_onTap_runningActionsCount = window.obj355_onTap_runningActionsCount - 1;

if (window.obj355_onTap_runningActionsCount < 0) {
	window.obj355_onTap_runningActionsCount = 0;
} else if (window.obj355_onTap_runningActionsCount == 0) {
	obj355_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj362 
stopMovie_357();
function stopMovie_357() {
	window.obj355_onTap_runningActionsCount = obj355_onTap_runningActionsCount + 1;

	var myVideo = $("#obj362")[0];
	myVideo.pause();
	window.obj355_onTap_runningActionsCount = window.obj355_onTap_runningActionsCount - 1;

if (window.obj355_onTap_runningActionsCount < 0) {
	window.obj355_onTap_runningActionsCount = 0;
} else if (window.obj355_onTap_runningActionsCount == 0) {
	obj355_onTap_actionGroup1();
}
}




































};
obj355_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj355_onTap_activeActionGroupIndex = -1;
		$("#obj355").trigger("obj355_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 355) {
				console.warn("de-queueing event obj355." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj355").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj355_onTap_activeActionGroupIndex = 1;
	














































};
obj335_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj335_onTap_activeActionGroupIndex = -1;
		$("#obj335").trigger("obj335_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 335) {
				console.warn("de-queueing event obj335." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj335").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj335_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_337();
function goToPage_337() {
	window.obj335_onTap_runningActionsCount = obj335_onTap_runningActionsCount + 1;

	$("#anchor50")[0].click();
	window.obj335_onTap_runningActionsCount = window.obj335_onTap_runningActionsCount - 1;

if (window.obj335_onTap_runningActionsCount < 0) {
	window.obj335_onTap_runningActionsCount = 0;
} else if (window.obj335_onTap_runningActionsCount == 0) {
	obj335_onTap_actionGroup1();
}
}













































};
obj335_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj335_onTap_activeActionGroupIndex = -1;
		$("#obj335").trigger("obj335_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 335) {
				console.warn("de-queueing event obj335." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj335").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj335_onTap_activeActionGroupIndex = 1;
	














































};
obj338_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj338_onTap_activeActionGroupIndex = -1;
		$("#obj338").trigger("obj338_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 338) {
				console.warn("de-queueing event obj338." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj338").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj338_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_340();
function goToPage_340() {
	window.obj338_onTap_runningActionsCount = obj338_onTap_runningActionsCount + 1;

	$("#anchor51")[0].click();
	window.obj338_onTap_runningActionsCount = window.obj338_onTap_runningActionsCount - 1;

if (window.obj338_onTap_runningActionsCount < 0) {
	window.obj338_onTap_runningActionsCount = 0;
} else if (window.obj338_onTap_runningActionsCount == 0) {
	obj338_onTap_actionGroup1();
}
}













































};
obj338_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj338_onTap_activeActionGroupIndex = -1;
		$("#obj338").trigger("obj338_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 338) {
				console.warn("de-queueing event obj338." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj338").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj338_onTap_activeActionGroupIndex = 1;
	














































};
obj341_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj341_onTap_activeActionGroupIndex = -1;
		$("#obj341").trigger("obj341_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 341) {
				console.warn("de-queueing event obj341." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj341").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj341_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj364 
hide_343();
function hide_343() {
	var selector = "#obj364";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj341_onTap_runningActionsCount = obj341_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj341_onTap_runningActionsCount = window.obj341_onTap_runningActionsCount - 1;

if (window.obj341_onTap_runningActionsCount < 0) {
	window.obj341_onTap_runningActionsCount = 0;
} else if (window.obj341_onTap_runningActionsCount == 0) {
	obj341_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_343(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj341_onTap_runningActionsCount = window.obj341_onTap_runningActionsCount - 1;

if (window.obj341_onTap_runningActionsCount < 0) {
	window.obj341_onTap_runningActionsCount = 0;
} else if (window.obj341_onTap_runningActionsCount == 0) {
	obj341_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj341_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj341_onTap_activeActionGroupIndex = -1;
		$("#obj341").trigger("obj341_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 341) {
				console.warn("de-queueing event obj341." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj341").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj341_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj341 
hide_345();
function hide_345() {
	var selector = "#obj341";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj341_onTap_runningActionsCount = obj341_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj341_onTap_runningActionsCount = window.obj341_onTap_runningActionsCount - 1;

if (window.obj341_onTap_runningActionsCount < 0) {
	window.obj341_onTap_runningActionsCount = 0;
} else if (window.obj341_onTap_runningActionsCount == 0) {
	obj341_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_345(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj341_onTap_runningActionsCount = window.obj341_onTap_runningActionsCount - 1;

if (window.obj341_onTap_runningActionsCount < 0) {
	window.obj341_onTap_runningActionsCount = 0;
} else if (window.obj341_onTap_runningActionsCount == 0) {
	obj341_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj347
(function(){
	window.obj341_onTap_runningActionsCount = obj341_onTap_runningActionsCount + 1;


	var selector = "#obj347";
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
					window.obj341_onTap_runningActionsCount = window.obj341_onTap_runningActionsCount - 1;

if (window.obj341_onTap_runningActionsCount < 0) {
	window.obj341_onTap_runningActionsCount = 0;
} else if (window.obj341_onTap_runningActionsCount == 0) {
	obj341_onTap_actionGroup2();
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
				window.obj341_onTap_runningActionsCount = window.obj341_onTap_runningActionsCount - 1;

if (window.obj341_onTap_runningActionsCount < 0) {
	window.obj341_onTap_runningActionsCount = 0;
} else if (window.obj341_onTap_runningActionsCount == 0) {
	obj341_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj341_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj341_onTap_activeActionGroupIndex = -1;
		$("#obj341").trigger("obj341_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 341) {
				console.warn("de-queueing event obj341." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj341").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj341_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj329
(function(){
	window.obj341_onTap_runningActionsCount = obj341_onTap_runningActionsCount + 1;


	var selector = "#obj329";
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
					window.obj341_onTap_runningActionsCount = window.obj341_onTap_runningActionsCount - 1;

if (window.obj341_onTap_runningActionsCount < 0) {
	window.obj341_onTap_runningActionsCount = 0;
} else if (window.obj341_onTap_runningActionsCount == 0) {
	obj341_onTap_actionGroup3();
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
				window.obj341_onTap_runningActionsCount = window.obj341_onTap_runningActionsCount - 1;

if (window.obj341_onTap_runningActionsCount < 0) {
	window.obj341_onTap_runningActionsCount = 0;
} else if (window.obj341_onTap_runningActionsCount == 0) {
	obj341_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj341_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj341_onTap_activeActionGroupIndex = -1;
		$("#obj341").trigger("obj341_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 341) {
				console.warn("de-queueing event obj341." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj341").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj341_onTap_activeActionGroupIndex = 3;
	














































};
obj349_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj349_onTap_activeActionGroupIndex = -1;
		$("#obj349").trigger("obj349_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 349) {
				console.warn("de-queueing event obj349." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj349").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj349_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj362
(function(){
	window.obj349_onTap_runningActionsCount = obj349_onTap_runningActionsCount + 1;


	var selector = "#obj362";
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
					window.obj349_onTap_runningActionsCount = window.obj349_onTap_runningActionsCount - 1;

if (window.obj349_onTap_runningActionsCount < 0) {
	window.obj349_onTap_runningActionsCount = 0;
} else if (window.obj349_onTap_runningActionsCount == 0) {
	obj349_onTap_actionGroup1();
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
				window.obj349_onTap_runningActionsCount = window.obj349_onTap_runningActionsCount - 1;

if (window.obj349_onTap_runningActionsCount < 0) {
	window.obj349_onTap_runningActionsCount = 0;
} else if (window.obj349_onTap_runningActionsCount == 0) {
	obj349_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj349_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj349_onTap_activeActionGroupIndex = -1;
		$("#obj349").trigger("obj349_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 349) {
				console.warn("de-queueing event obj349." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj349").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj349_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj362 
playMovie_352();
function playMovie_352() {
	window.obj349_onTap_runningActionsCount = obj349_onTap_runningActionsCount + 1;

	var myVideo = $("#obj362")[0];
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
		    window.obj349_onTap_runningActionsCount = window.obj349_onTap_runningActionsCount - 1;

if (window.obj349_onTap_runningActionsCount < 0) {
	window.obj349_onTap_runningActionsCount = 0;
} else if (window.obj349_onTap_runningActionsCount == 0) {
	obj349_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj349_onTap_runningActionsCount = window.obj349_onTap_runningActionsCount - 1;

if (window.obj349_onTap_runningActionsCount < 0) {
	window.obj349_onTap_runningActionsCount = 0;
} else if (window.obj349_onTap_runningActionsCount == 0) {
	obj349_onTap_actionGroup2();
}
	}
}






































};
obj349_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj349_onTap_activeActionGroupIndex = -1;
		$("#obj349").trigger("obj349_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 349) {
				console.warn("de-queueing event obj349." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj349").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj349_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj349 
hide_353();
function hide_353() {
	var selector = "#obj349";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj349_onTap_runningActionsCount = obj349_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj349_onTap_runningActionsCount = window.obj349_onTap_runningActionsCount - 1;

if (window.obj349_onTap_runningActionsCount < 0) {
	window.obj349_onTap_runningActionsCount = 0;
} else if (window.obj349_onTap_runningActionsCount == 0) {
	obj349_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_353(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj349_onTap_runningActionsCount = window.obj349_onTap_runningActionsCount - 1;

if (window.obj349_onTap_runningActionsCount < 0) {
	window.obj349_onTap_runningActionsCount = 0;
} else if (window.obj349_onTap_runningActionsCount == 0) {
	obj349_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj349_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj349_onTap_activeActionGroupIndex = -1;
		$("#obj349").trigger("obj349_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 349) {
				console.warn("de-queueing event obj349." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj349").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj349_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj355
(function(){
	window.obj349_onTap_runningActionsCount = obj349_onTap_runningActionsCount + 1;


	var selector = "#obj355";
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
					window.obj349_onTap_runningActionsCount = window.obj349_onTap_runningActionsCount - 1;

if (window.obj349_onTap_runningActionsCount < 0) {
	window.obj349_onTap_runningActionsCount = 0;
} else if (window.obj349_onTap_runningActionsCount == 0) {
	obj349_onTap_actionGroup4();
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
				window.obj349_onTap_runningActionsCount = window.obj349_onTap_runningActionsCount - 1;

if (window.obj349_onTap_runningActionsCount < 0) {
	window.obj349_onTap_runningActionsCount = 0;
} else if (window.obj349_onTap_runningActionsCount == 0) {
	obj349_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj349_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj349_onTap_activeActionGroupIndex = -1;
		$("#obj349").trigger("obj349_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 349) {
				console.warn("de-queueing event obj349." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj349").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj349_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		




































































































/*
 *
 *   obj1292: Event Touch Down
 *
 */

$("#obj1292").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1292_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1292_onTap is still running");
	return;
}
var obj1292_onTap_runningActionsCount = 0;
var obj1292_onTap_loopCount = 0;
obj1292_onTap_actionGroup0();
});


















/*
 *
 *   obj323: Event Touch Down
 *
 */

$("#obj323").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj323_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj323_onTap is still running");
	return;
}
var obj323_onTap_runningActionsCount = 0;
var obj323_onTap_loopCount = 0;
obj323_onTap_actionGroup0();
});


















/*
 *
 *   obj329: Event Touch Down
 *
 */

$("#obj329").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj329_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj329_onTap is still running");
	return;
}
var obj329_onTap_runningActionsCount = 0;
var obj329_onTap_loopCount = 0;
obj329_onTap_actionGroup0();
});





































/*
 *
 *   obj355: Event Touch Down
 *
 */

$("#obj355").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj355_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj355_onTap is still running");
	return;
}
var obj355_onTap_runningActionsCount = 0;
var obj355_onTap_loopCount = 0;
obj355_onTap_actionGroup0();
});


















/*
 *
 *   obj335: Event Touch Down
 *
 */

$("#obj335").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj335_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj335_onTap is still running");
	return;
}
var obj335_onTap_runningActionsCount = 0;
var obj335_onTap_loopCount = 0;
obj335_onTap_actionGroup0();
});


















/*
 *
 *   obj338: Event Touch Down
 *
 */

$("#obj338").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj338_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj338_onTap is still running");
	return;
}
var obj338_onTap_runningActionsCount = 0;
var obj338_onTap_loopCount = 0;
obj338_onTap_actionGroup0();
});


















/*
 *
 *   obj341: Event Touch Down
 *
 */

$("#obj341").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj341_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj341_onTap is still running");
	return;
}
var obj341_onTap_runningActionsCount = 0;
var obj341_onTap_loopCount = 0;
obj341_onTap_actionGroup0();
});


















/*
 *
 *   obj349: Event Touch Down
 *
 */

$("#obj349").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj349_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj349_onTap is still running");
	return;
}
var obj349_onTap_runningActionsCount = 0;
var obj349_onTap_loopCount = 0;
obj349_onTap_actionGroup0();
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
	
$("#obj347").trigger('SCEventShow');
$("#obj1343").trigger('SCEventShow');
$("#obj318").trigger('SCEventShow');
$("#obj1292").trigger('SCEventShow');
$("#obj323").trigger('SCEventShow');
$("#obj329").trigger('SCEventShow');
$("#obj326").trigger('SCEventShow');
$("#obj335").trigger('SCEventShow');
$("#obj338").trigger('SCEventShow');
$("#obj349").trigger('SCEventShow');
	

});