pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 792;
pubcoder.page.title = pubcoder.page.title || "13";
pubcoder.page.number = pubcoder.page.number || 13;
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
var obj977_onTap_activeActionGroupIndex = -1;
var obj977_onTap_runningActionsCount = 0;
var obj977_onTap_loopCount = 0;
var obj1313_onTap_activeActionGroupIndex = -1;
var obj1313_onTap_runningActionsCount = 0;
var obj1313_onTap_loopCount = 0;
var obj803_onTap_activeActionGroupIndex = -1;
var obj803_onTap_runningActionsCount = 0;
var obj803_onTap_loopCount = 0;
var obj1017_onTap_activeActionGroupIndex = -1;
var obj1017_onTap_runningActionsCount = 0;
var obj1017_onTap_loopCount = 0;
var obj818_onTap_activeActionGroupIndex = -1;
var obj818_onTap_runningActionsCount = 0;
var obj818_onTap_loopCount = 0;
var obj1026_onTap_activeActionGroupIndex = -1;
var obj1026_onTap_runningActionsCount = 0;
var obj1026_onTap_loopCount = 0;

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
		
obj977_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj977_onTap_activeActionGroupIndex = -1;
		$("#obj977").trigger("obj977_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 977) {
				console.warn("de-queueing event obj977." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj977").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj977_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_979();
function goToPage_979() {
	window.obj977_onTap_runningActionsCount = obj977_onTap_runningActionsCount + 1;

	$("#anchor94")[0].click();
	window.obj977_onTap_runningActionsCount = window.obj977_onTap_runningActionsCount - 1;

if (window.obj977_onTap_runningActionsCount < 0) {
	window.obj977_onTap_runningActionsCount = 0;
} else if (window.obj977_onTap_runningActionsCount == 0) {
	obj977_onTap_actionGroup1();
}
}













































};
obj977_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj977_onTap_activeActionGroupIndex = -1;
		$("#obj977").trigger("obj977_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 977) {
				console.warn("de-queueing event obj977." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj977").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj977_onTap_activeActionGroupIndex = 1;
	














































};
obj1313_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1313_onTap_activeActionGroupIndex = -1;
		$("#obj1313").trigger("obj1313_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1313) {
				console.warn("de-queueing event obj1313." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1313").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1313_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1315();
function goToPage_1315() {
	window.obj1313_onTap_runningActionsCount = obj1313_onTap_runningActionsCount + 1;

	$("#anchor95")[0].click();
	window.obj1313_onTap_runningActionsCount = window.obj1313_onTap_runningActionsCount - 1;

if (window.obj1313_onTap_runningActionsCount < 0) {
	window.obj1313_onTap_runningActionsCount = 0;
} else if (window.obj1313_onTap_runningActionsCount == 0) {
	obj1313_onTap_actionGroup1();
}
}













































};
obj1313_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1313_onTap_activeActionGroupIndex = -1;
		$("#obj1313").trigger("obj1313_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1313) {
				console.warn("de-queueing event obj1313." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1313").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1313_onTap_activeActionGroupIndex = 1;
	














































};
obj803_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj803_onTap_activeActionGroupIndex = -1;
		$("#obj803").trigger("obj803_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 803) {
				console.warn("de-queueing event obj803." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj803").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj803_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_805();
function goToPage_805() {
	window.obj803_onTap_runningActionsCount = obj803_onTap_runningActionsCount + 1;

	$("#anchor96")[0].click();
	window.obj803_onTap_runningActionsCount = window.obj803_onTap_runningActionsCount - 1;

if (window.obj803_onTap_runningActionsCount < 0) {
	window.obj803_onTap_runningActionsCount = 0;
} else if (window.obj803_onTap_runningActionsCount == 0) {
	obj803_onTap_actionGroup1();
}
}













































};
obj803_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj803_onTap_activeActionGroupIndex = -1;
		$("#obj803").trigger("obj803_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 803) {
				console.warn("de-queueing event obj803." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj803").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj803_onTap_activeActionGroupIndex = 1;
	














































};
obj1017_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1017_onTap_activeActionGroupIndex = -1;
		$("#obj1017").trigger("obj1017_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1017) {
				console.warn("de-queueing event obj1017." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1017").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1017_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1024 
hide_1020();
function hide_1020() {
	var selector = "#obj1024";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1017_onTap_runningActionsCount = obj1017_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;

if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1020(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;

if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj1017 
hide_1021();
function hide_1021() {
	var selector = "#obj1017";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1017_onTap_runningActionsCount = obj1017_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;

if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1021(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;

if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj1026
(function(){
	window.obj1017_onTap_runningActionsCount = obj1017_onTap_runningActionsCount + 1;


	var selector = "#obj1026";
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
					window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;

if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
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
				window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;

if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj1024 
stopMovie_1019();
function stopMovie_1019() {
	window.obj1017_onTap_runningActionsCount = obj1017_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1024")[0];
	myVideo.pause();
	window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;

if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
}
}




































};
obj1017_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1017_onTap_activeActionGroupIndex = -1;
		$("#obj1017").trigger("obj1017_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1017) {
				console.warn("de-queueing event obj1017." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1017").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1017_onTap_activeActionGroupIndex = 1;
	














































};
obj818_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj818_onTap_activeActionGroupIndex = -1;
		$("#obj818").trigger("obj818_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 818) {
				console.warn("de-queueing event obj818." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj818").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj818_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_820();
function goToPage_820() {
	window.obj818_onTap_runningActionsCount = obj818_onTap_runningActionsCount + 1;

	$("#anchor97")[0].click();
	window.obj818_onTap_runningActionsCount = window.obj818_onTap_runningActionsCount - 1;

if (window.obj818_onTap_runningActionsCount < 0) {
	window.obj818_onTap_runningActionsCount = 0;
} else if (window.obj818_onTap_runningActionsCount == 0) {
	obj818_onTap_actionGroup1();
}
}













































};
obj818_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj818_onTap_activeActionGroupIndex = -1;
		$("#obj818").trigger("obj818_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 818) {
				console.warn("de-queueing event obj818." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj818").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj818_onTap_activeActionGroupIndex = 1;
	














































};
obj1026_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1026_onTap_activeActionGroupIndex = -1;
		$("#obj1026").trigger("obj1026_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1026) {
				console.warn("de-queueing event obj1026." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1026").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1026_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj1024
(function(){
	window.obj1026_onTap_runningActionsCount = obj1026_onTap_runningActionsCount + 1;


	var selector = "#obj1024";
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
					window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;

if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup1();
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
				window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;

if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1026_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1026_onTap_activeActionGroupIndex = -1;
		$("#obj1026").trigger("obj1026_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1026) {
				console.warn("de-queueing event obj1026." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1026").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1026_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj1024 
playMovie_1029();
function playMovie_1029() {
	window.obj1026_onTap_runningActionsCount = obj1026_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1024")[0];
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
		    window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;

if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;

if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup2();
}
	}
}






































};
obj1026_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1026_onTap_activeActionGroupIndex = -1;
		$("#obj1026").trigger("obj1026_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1026) {
				console.warn("de-queueing event obj1026." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1026").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1026_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1026 
hide_1030();
function hide_1030() {
	var selector = "#obj1026";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1026_onTap_runningActionsCount = obj1026_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;

if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1030(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;

if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1026_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1026_onTap_activeActionGroupIndex = -1;
		$("#obj1026").trigger("obj1026_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1026) {
				console.warn("de-queueing event obj1026." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1026").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1026_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj1017
(function(){
	window.obj1026_onTap_runningActionsCount = obj1026_onTap_runningActionsCount + 1;


	var selector = "#obj1017";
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
					window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;

if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup4();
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
				window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;

if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1026_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1026_onTap_activeActionGroupIndex = -1;
		$("#obj1026").trigger("obj1026_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1026) {
				console.warn("de-queueing event obj1026." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1026").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1026_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

















































































/*
 *
 *   obj977: Event Touch Down
 *
 */

$("#obj977").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj977_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj977_onTap is still running");
	return;
}
var obj977_onTap_runningActionsCount = 0;
var obj977_onTap_loopCount = 0;
obj977_onTap_actionGroup0();
});





































/*
 *
 *   obj1313: Event Touch Down
 *
 */

$("#obj1313").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1313_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1313_onTap is still running");
	return;
}
var obj1313_onTap_runningActionsCount = 0;
var obj1313_onTap_loopCount = 0;
obj1313_onTap_actionGroup0();
});


















/*
 *
 *   obj803: Event Touch Down
 *
 */

$("#obj803").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj803_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj803_onTap is still running");
	return;
}
var obj803_onTap_runningActionsCount = 0;
var obj803_onTap_loopCount = 0;
obj803_onTap_actionGroup0();
});


















/*
 *
 *   obj1017: Event Touch Down
 *
 */

$("#obj1017").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1017_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1017_onTap is still running");
	return;
}
var obj1017_onTap_runningActionsCount = 0;
var obj1017_onTap_loopCount = 0;
obj1017_onTap_actionGroup0();
});





































/*
 *
 *   obj818: Event Touch Down
 *
 */

$("#obj818").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj818_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj818_onTap is still running");
	return;
}
var obj818_onTap_runningActionsCount = 0;
var obj818_onTap_loopCount = 0;
obj818_onTap_actionGroup0();
});


















/*
 *
 *   obj1026: Event Touch Down
 *
 */

$("#obj1026").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1026_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1026_onTap is still running");
	return;
}
var obj1026_onTap_runningActionsCount = 0;
var obj1026_onTap_loopCount = 0;
obj1026_onTap_actionGroup0();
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
	
$("#obj1353").trigger('SCEventShow');
$("#obj827").trigger('SCEventShow');
$("#obj796").trigger('SCEventShow');
$("#obj977").trigger('SCEventShow');
$("#obj798").trigger('SCEventShow');
$("#obj1313").trigger('SCEventShow');
$("#obj803").trigger('SCEventShow');
$("#obj806").trigger('SCEventShow');
$("#obj818").trigger('SCEventShow');
$("#obj1026").trigger('SCEventShow');
	

});