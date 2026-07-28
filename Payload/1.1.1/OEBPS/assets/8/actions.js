pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 422;
pubcoder.page.title = pubcoder.page.title || "8";
pubcoder.page.number = pubcoder.page.number || 8;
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
var obj1295_onTap_activeActionGroupIndex = -1;
var obj1295_onTap_runningActionsCount = 0;
var obj1295_onTap_loopCount = 0;
var obj433_onTap_activeActionGroupIndex = -1;
var obj433_onTap_runningActionsCount = 0;
var obj433_onTap_loopCount = 0;
var obj439_onTap_activeActionGroupIndex = -1;
var obj439_onTap_runningActionsCount = 0;
var obj439_onTap_loopCount = 0;
var obj465_onTap_activeActionGroupIndex = -1;
var obj465_onTap_runningActionsCount = 0;
var obj465_onTap_loopCount = 0;
var obj445_onTap_activeActionGroupIndex = -1;
var obj445_onTap_runningActionsCount = 0;
var obj445_onTap_loopCount = 0;
var obj448_onTap_activeActionGroupIndex = -1;
var obj448_onTap_runningActionsCount = 0;
var obj448_onTap_loopCount = 0;
var obj451_onTap_activeActionGroupIndex = -1;
var obj451_onTap_runningActionsCount = 0;
var obj451_onTap_loopCount = 0;
var obj459_onTap_activeActionGroupIndex = -1;
var obj459_onTap_runningActionsCount = 0;
var obj459_onTap_loopCount = 0;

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
		
obj1295_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1295_onTap_activeActionGroupIndex = -1;
		$("#obj1295").trigger("obj1295_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1295) {
				console.warn("de-queueing event obj1295." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1295").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1295_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1297();
function goToPage_1297() {
	window.obj1295_onTap_runningActionsCount = obj1295_onTap_runningActionsCount + 1;

	$("#anchor62")[0].click();
	window.obj1295_onTap_runningActionsCount = window.obj1295_onTap_runningActionsCount - 1;

if (window.obj1295_onTap_runningActionsCount < 0) {
	window.obj1295_onTap_runningActionsCount = 0;
} else if (window.obj1295_onTap_runningActionsCount == 0) {
	obj1295_onTap_actionGroup1();
}
}













































};
obj1295_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1295_onTap_activeActionGroupIndex = -1;
		$("#obj1295").trigger("obj1295_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1295) {
				console.warn("de-queueing event obj1295." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1295").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1295_onTap_activeActionGroupIndex = 1;
	














































};
obj433_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj433_onTap_activeActionGroupIndex = -1;
		$("#obj433").trigger("obj433_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 433) {
				console.warn("de-queueing event obj433." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj433").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj433_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_435();
function goToPage_435() {
	window.obj433_onTap_runningActionsCount = obj433_onTap_runningActionsCount + 1;

	$("#anchor63")[0].click();
	window.obj433_onTap_runningActionsCount = window.obj433_onTap_runningActionsCount - 1;

if (window.obj433_onTap_runningActionsCount < 0) {
	window.obj433_onTap_runningActionsCount = 0;
} else if (window.obj433_onTap_runningActionsCount == 0) {
	obj433_onTap_actionGroup1();
}
}













































};
obj433_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj433_onTap_activeActionGroupIndex = -1;
		$("#obj433").trigger("obj433_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 433) {
				console.warn("de-queueing event obj433." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj433").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj433_onTap_activeActionGroupIndex = 1;
	














































};
obj439_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj439_onTap_activeActionGroupIndex = -1;
		$("#obj439").trigger("obj439_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 439) {
				console.warn("de-queueing event obj439." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj439").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj439_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj457 
hide_441();
function hide_441() {
	var selector = "#obj457";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj439_onTap_runningActionsCount = obj439_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj439_onTap_runningActionsCount = window.obj439_onTap_runningActionsCount - 1;

if (window.obj439_onTap_runningActionsCount < 0) {
	window.obj439_onTap_runningActionsCount = 0;
} else if (window.obj439_onTap_runningActionsCount == 0) {
	obj439_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_441(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj439_onTap_runningActionsCount = window.obj439_onTap_runningActionsCount - 1;

if (window.obj439_onTap_runningActionsCount < 0) {
	window.obj439_onTap_runningActionsCount = 0;
} else if (window.obj439_onTap_runningActionsCount == 0) {
	obj439_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj439_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj439_onTap_activeActionGroupIndex = -1;
		$("#obj439").trigger("obj439_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 439) {
				console.warn("de-queueing event obj439." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj439").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj439_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj474
(function(){
	window.obj439_onTap_runningActionsCount = obj439_onTap_runningActionsCount + 1;


	var selector = "#obj474";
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
					window.obj439_onTap_runningActionsCount = window.obj439_onTap_runningActionsCount - 1;

if (window.obj439_onTap_runningActionsCount < 0) {
	window.obj439_onTap_runningActionsCount = 0;
} else if (window.obj439_onTap_runningActionsCount == 0) {
	obj439_onTap_actionGroup2();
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
				window.obj439_onTap_runningActionsCount = window.obj439_onTap_runningActionsCount - 1;

if (window.obj439_onTap_runningActionsCount < 0) {
	window.obj439_onTap_runningActionsCount = 0;
} else if (window.obj439_onTap_runningActionsCount == 0) {
	obj439_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj439_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj439_onTap_activeActionGroupIndex = -1;
		$("#obj439").trigger("obj439_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 439) {
				console.warn("de-queueing event obj439." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj439").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj439_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj451
(function(){
	window.obj439_onTap_runningActionsCount = obj439_onTap_runningActionsCount + 1;


	var selector = "#obj451";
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
					window.obj439_onTap_runningActionsCount = window.obj439_onTap_runningActionsCount - 1;

if (window.obj439_onTap_runningActionsCount < 0) {
	window.obj439_onTap_runningActionsCount = 0;
} else if (window.obj439_onTap_runningActionsCount == 0) {
	obj439_onTap_actionGroup3();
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
				window.obj439_onTap_runningActionsCount = window.obj439_onTap_runningActionsCount - 1;

if (window.obj439_onTap_runningActionsCount < 0) {
	window.obj439_onTap_runningActionsCount = 0;
} else if (window.obj439_onTap_runningActionsCount == 0) {
	obj439_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj439_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj439_onTap_activeActionGroupIndex = -1;
		$("#obj439").trigger("obj439_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 439) {
				console.warn("de-queueing event obj439." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj439").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj439_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj439 
hide_444();
function hide_444() {
	var selector = "#obj439";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj439_onTap_runningActionsCount = obj439_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj439_onTap_runningActionsCount = window.obj439_onTap_runningActionsCount - 1;

if (window.obj439_onTap_runningActionsCount < 0) {
	window.obj439_onTap_runningActionsCount = 0;
} else if (window.obj439_onTap_runningActionsCount == 0) {
	obj439_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_444(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj439_onTap_runningActionsCount = window.obj439_onTap_runningActionsCount - 1;

if (window.obj439_onTap_runningActionsCount < 0) {
	window.obj439_onTap_runningActionsCount = 0;
} else if (window.obj439_onTap_runningActionsCount == 0) {
	obj439_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj439_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj439_onTap_activeActionGroupIndex = -1;
		$("#obj439").trigger("obj439_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 439) {
				console.warn("de-queueing event obj439." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj439").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj439_onTap_activeActionGroupIndex = 4;
	














































};
obj465_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj465_onTap_activeActionGroupIndex = -1;
		$("#obj465").trigger("obj465_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 465) {
				console.warn("de-queueing event obj465." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj465").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj465_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj472 
hide_468();
function hide_468() {
	var selector = "#obj472";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj465_onTap_runningActionsCount = obj465_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj465_onTap_runningActionsCount = window.obj465_onTap_runningActionsCount - 1;

if (window.obj465_onTap_runningActionsCount < 0) {
	window.obj465_onTap_runningActionsCount = 0;
} else if (window.obj465_onTap_runningActionsCount == 0) {
	obj465_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_468(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj465_onTap_runningActionsCount = window.obj465_onTap_runningActionsCount - 1;

if (window.obj465_onTap_runningActionsCount < 0) {
	window.obj465_onTap_runningActionsCount = 0;
} else if (window.obj465_onTap_runningActionsCount == 0) {
	obj465_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj465 
hide_469();
function hide_469() {
	var selector = "#obj465";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj465_onTap_runningActionsCount = obj465_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj465_onTap_runningActionsCount = window.obj465_onTap_runningActionsCount - 1;

if (window.obj465_onTap_runningActionsCount < 0) {
	window.obj465_onTap_runningActionsCount = 0;
} else if (window.obj465_onTap_runningActionsCount == 0) {
	obj465_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_469(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj465_onTap_runningActionsCount = window.obj465_onTap_runningActionsCount - 1;

if (window.obj465_onTap_runningActionsCount < 0) {
	window.obj465_onTap_runningActionsCount = 0;
} else if (window.obj465_onTap_runningActionsCount == 0) {
	obj465_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj459
(function(){
	window.obj465_onTap_runningActionsCount = obj465_onTap_runningActionsCount + 1;


	var selector = "#obj459";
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
					window.obj465_onTap_runningActionsCount = window.obj465_onTap_runningActionsCount - 1;

if (window.obj465_onTap_runningActionsCount < 0) {
	window.obj465_onTap_runningActionsCount = 0;
} else if (window.obj465_onTap_runningActionsCount == 0) {
	obj465_onTap_actionGroup1();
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
				window.obj465_onTap_runningActionsCount = window.obj465_onTap_runningActionsCount - 1;

if (window.obj465_onTap_runningActionsCount < 0) {
	window.obj465_onTap_runningActionsCount = 0;
} else if (window.obj465_onTap_runningActionsCount == 0) {
	obj465_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj472 
stopMovie_467();
function stopMovie_467() {
	window.obj465_onTap_runningActionsCount = obj465_onTap_runningActionsCount + 1;

	var myVideo = $("#obj472")[0];
	myVideo.pause();
	window.obj465_onTap_runningActionsCount = window.obj465_onTap_runningActionsCount - 1;

if (window.obj465_onTap_runningActionsCount < 0) {
	window.obj465_onTap_runningActionsCount = 0;
} else if (window.obj465_onTap_runningActionsCount == 0) {
	obj465_onTap_actionGroup1();
}
}




































};
obj465_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj465_onTap_activeActionGroupIndex = -1;
		$("#obj465").trigger("obj465_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 465) {
				console.warn("de-queueing event obj465." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj465").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj465_onTap_activeActionGroupIndex = 1;
	














































};
obj445_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj445_onTap_activeActionGroupIndex = -1;
		$("#obj445").trigger("obj445_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 445) {
				console.warn("de-queueing event obj445." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj445").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj445_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_447();
function goToPage_447() {
	window.obj445_onTap_runningActionsCount = obj445_onTap_runningActionsCount + 1;

	$("#anchor64")[0].click();
	window.obj445_onTap_runningActionsCount = window.obj445_onTap_runningActionsCount - 1;

if (window.obj445_onTap_runningActionsCount < 0) {
	window.obj445_onTap_runningActionsCount = 0;
} else if (window.obj445_onTap_runningActionsCount == 0) {
	obj445_onTap_actionGroup1();
}
}













































};
obj445_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj445_onTap_activeActionGroupIndex = -1;
		$("#obj445").trigger("obj445_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 445) {
				console.warn("de-queueing event obj445." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj445").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj445_onTap_activeActionGroupIndex = 1;
	














































};
obj448_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj448_onTap_activeActionGroupIndex = -1;
		$("#obj448").trigger("obj448_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 448) {
				console.warn("de-queueing event obj448." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj448").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj448_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_450();
function goToPage_450() {
	window.obj448_onTap_runningActionsCount = obj448_onTap_runningActionsCount + 1;

	$("#anchor65")[0].click();
	window.obj448_onTap_runningActionsCount = window.obj448_onTap_runningActionsCount - 1;

if (window.obj448_onTap_runningActionsCount < 0) {
	window.obj448_onTap_runningActionsCount = 0;
} else if (window.obj448_onTap_runningActionsCount == 0) {
	obj448_onTap_actionGroup1();
}
}













































};
obj448_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj448_onTap_activeActionGroupIndex = -1;
		$("#obj448").trigger("obj448_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 448) {
				console.warn("de-queueing event obj448." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj448").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj448_onTap_activeActionGroupIndex = 1;
	














































};
obj451_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj451_onTap_activeActionGroupIndex = -1;
		$("#obj451").trigger("obj451_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 451) {
				console.warn("de-queueing event obj451." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj451").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj451_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj474 
hide_453();
function hide_453() {
	var selector = "#obj474";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj451_onTap_runningActionsCount = obj451_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj451_onTap_runningActionsCount = window.obj451_onTap_runningActionsCount - 1;

if (window.obj451_onTap_runningActionsCount < 0) {
	window.obj451_onTap_runningActionsCount = 0;
} else if (window.obj451_onTap_runningActionsCount == 0) {
	obj451_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_453(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj451_onTap_runningActionsCount = window.obj451_onTap_runningActionsCount - 1;

if (window.obj451_onTap_runningActionsCount < 0) {
	window.obj451_onTap_runningActionsCount = 0;
} else if (window.obj451_onTap_runningActionsCount == 0) {
	obj451_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj451_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj451_onTap_activeActionGroupIndex = -1;
		$("#obj451").trigger("obj451_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 451) {
				console.warn("de-queueing event obj451." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj451").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj451_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj451 
hide_455();
function hide_455() {
	var selector = "#obj451";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj451_onTap_runningActionsCount = obj451_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj451_onTap_runningActionsCount = window.obj451_onTap_runningActionsCount - 1;

if (window.obj451_onTap_runningActionsCount < 0) {
	window.obj451_onTap_runningActionsCount = 0;
} else if (window.obj451_onTap_runningActionsCount == 0) {
	obj451_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_455(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj451_onTap_runningActionsCount = window.obj451_onTap_runningActionsCount - 1;

if (window.obj451_onTap_runningActionsCount < 0) {
	window.obj451_onTap_runningActionsCount = 0;
} else if (window.obj451_onTap_runningActionsCount == 0) {
	obj451_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj457
(function(){
	window.obj451_onTap_runningActionsCount = obj451_onTap_runningActionsCount + 1;


	var selector = "#obj457";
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
					window.obj451_onTap_runningActionsCount = window.obj451_onTap_runningActionsCount - 1;

if (window.obj451_onTap_runningActionsCount < 0) {
	window.obj451_onTap_runningActionsCount = 0;
} else if (window.obj451_onTap_runningActionsCount == 0) {
	obj451_onTap_actionGroup2();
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
				window.obj451_onTap_runningActionsCount = window.obj451_onTap_runningActionsCount - 1;

if (window.obj451_onTap_runningActionsCount < 0) {
	window.obj451_onTap_runningActionsCount = 0;
} else if (window.obj451_onTap_runningActionsCount == 0) {
	obj451_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj451_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj451_onTap_activeActionGroupIndex = -1;
		$("#obj451").trigger("obj451_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 451) {
				console.warn("de-queueing event obj451." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj451").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj451_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj439
(function(){
	window.obj451_onTap_runningActionsCount = obj451_onTap_runningActionsCount + 1;


	var selector = "#obj439";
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
					window.obj451_onTap_runningActionsCount = window.obj451_onTap_runningActionsCount - 1;

if (window.obj451_onTap_runningActionsCount < 0) {
	window.obj451_onTap_runningActionsCount = 0;
} else if (window.obj451_onTap_runningActionsCount == 0) {
	obj451_onTap_actionGroup3();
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
				window.obj451_onTap_runningActionsCount = window.obj451_onTap_runningActionsCount - 1;

if (window.obj451_onTap_runningActionsCount < 0) {
	window.obj451_onTap_runningActionsCount = 0;
} else if (window.obj451_onTap_runningActionsCount == 0) {
	obj451_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj451_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj451_onTap_activeActionGroupIndex = -1;
		$("#obj451").trigger("obj451_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 451) {
				console.warn("de-queueing event obj451." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj451").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj451_onTap_activeActionGroupIndex = 3;
	














































};
obj459_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj459_onTap_activeActionGroupIndex = -1;
		$("#obj459").trigger("obj459_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 459) {
				console.warn("de-queueing event obj459." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj459").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj459_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj472
(function(){
	window.obj459_onTap_runningActionsCount = obj459_onTap_runningActionsCount + 1;


	var selector = "#obj472";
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
					window.obj459_onTap_runningActionsCount = window.obj459_onTap_runningActionsCount - 1;

if (window.obj459_onTap_runningActionsCount < 0) {
	window.obj459_onTap_runningActionsCount = 0;
} else if (window.obj459_onTap_runningActionsCount == 0) {
	obj459_onTap_actionGroup1();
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
				window.obj459_onTap_runningActionsCount = window.obj459_onTap_runningActionsCount - 1;

if (window.obj459_onTap_runningActionsCount < 0) {
	window.obj459_onTap_runningActionsCount = 0;
} else if (window.obj459_onTap_runningActionsCount == 0) {
	obj459_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj459_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj459_onTap_activeActionGroupIndex = -1;
		$("#obj459").trigger("obj459_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 459) {
				console.warn("de-queueing event obj459." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj459").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj459_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj472 
playMovie_462();
function playMovie_462() {
	window.obj459_onTap_runningActionsCount = obj459_onTap_runningActionsCount + 1;

	var myVideo = $("#obj472")[0];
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
		    window.obj459_onTap_runningActionsCount = window.obj459_onTap_runningActionsCount - 1;

if (window.obj459_onTap_runningActionsCount < 0) {
	window.obj459_onTap_runningActionsCount = 0;
} else if (window.obj459_onTap_runningActionsCount == 0) {
	obj459_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj459_onTap_runningActionsCount = window.obj459_onTap_runningActionsCount - 1;

if (window.obj459_onTap_runningActionsCount < 0) {
	window.obj459_onTap_runningActionsCount = 0;
} else if (window.obj459_onTap_runningActionsCount == 0) {
	obj459_onTap_actionGroup2();
}
	}
}






































};
obj459_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj459_onTap_activeActionGroupIndex = -1;
		$("#obj459").trigger("obj459_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 459) {
				console.warn("de-queueing event obj459." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj459").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj459_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj459 
hide_463();
function hide_463() {
	var selector = "#obj459";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj459_onTap_runningActionsCount = obj459_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj459_onTap_runningActionsCount = window.obj459_onTap_runningActionsCount - 1;

if (window.obj459_onTap_runningActionsCount < 0) {
	window.obj459_onTap_runningActionsCount = 0;
} else if (window.obj459_onTap_runningActionsCount == 0) {
	obj459_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_463(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj459_onTap_runningActionsCount = window.obj459_onTap_runningActionsCount - 1;

if (window.obj459_onTap_runningActionsCount < 0) {
	window.obj459_onTap_runningActionsCount = 0;
} else if (window.obj459_onTap_runningActionsCount == 0) {
	obj459_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj459_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj459_onTap_activeActionGroupIndex = -1;
		$("#obj459").trigger("obj459_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 459) {
				console.warn("de-queueing event obj459." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj459").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj459_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj465
(function(){
	window.obj459_onTap_runningActionsCount = obj459_onTap_runningActionsCount + 1;


	var selector = "#obj465";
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
					window.obj459_onTap_runningActionsCount = window.obj459_onTap_runningActionsCount - 1;

if (window.obj459_onTap_runningActionsCount < 0) {
	window.obj459_onTap_runningActionsCount = 0;
} else if (window.obj459_onTap_runningActionsCount == 0) {
	obj459_onTap_actionGroup4();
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
				window.obj459_onTap_runningActionsCount = window.obj459_onTap_runningActionsCount - 1;

if (window.obj459_onTap_runningActionsCount < 0) {
	window.obj459_onTap_runningActionsCount = 0;
} else if (window.obj459_onTap_runningActionsCount == 0) {
	obj459_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj459_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj459_onTap_activeActionGroupIndex = -1;
		$("#obj459").trigger("obj459_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 459) {
				console.warn("de-queueing event obj459." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj459").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj459_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		




































































































/*
 *
 *   obj1295: Event Touch Down
 *
 */

$("#obj1295").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1295_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1295_onTap is still running");
	return;
}
var obj1295_onTap_runningActionsCount = 0;
var obj1295_onTap_loopCount = 0;
obj1295_onTap_actionGroup0();
});


















/*
 *
 *   obj433: Event Touch Down
 *
 */

$("#obj433").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj433_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj433_onTap is still running");
	return;
}
var obj433_onTap_runningActionsCount = 0;
var obj433_onTap_loopCount = 0;
obj433_onTap_actionGroup0();
});


















/*
 *
 *   obj439: Event Touch Down
 *
 */

$("#obj439").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj439_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj439_onTap is still running");
	return;
}
var obj439_onTap_runningActionsCount = 0;
var obj439_onTap_loopCount = 0;
obj439_onTap_actionGroup0();
});





































/*
 *
 *   obj465: Event Touch Down
 *
 */

$("#obj465").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj465_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj465_onTap is still running");
	return;
}
var obj465_onTap_runningActionsCount = 0;
var obj465_onTap_loopCount = 0;
obj465_onTap_actionGroup0();
});


















/*
 *
 *   obj445: Event Touch Down
 *
 */

$("#obj445").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj445_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj445_onTap is still running");
	return;
}
var obj445_onTap_runningActionsCount = 0;
var obj445_onTap_loopCount = 0;
obj445_onTap_actionGroup0();
});


















/*
 *
 *   obj448: Event Touch Down
 *
 */

$("#obj448").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj448_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj448_onTap is still running");
	return;
}
var obj448_onTap_runningActionsCount = 0;
var obj448_onTap_loopCount = 0;
obj448_onTap_actionGroup0();
});


















/*
 *
 *   obj451: Event Touch Down
 *
 */

$("#obj451").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj451_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj451_onTap is still running");
	return;
}
var obj451_onTap_runningActionsCount = 0;
var obj451_onTap_loopCount = 0;
obj451_onTap_actionGroup0();
});


















/*
 *
 *   obj459: Event Touch Down
 *
 */

$("#obj459").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj459_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj459_onTap is still running");
	return;
}
var obj459_onTap_runningActionsCount = 0;
var obj459_onTap_loopCount = 0;
obj459_onTap_actionGroup0();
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
	
$("#obj1345").trigger('SCEventShow');
$("#obj457").trigger('SCEventShow');
$("#obj428").trigger('SCEventShow');
$("#obj1295").trigger('SCEventShow');
$("#obj433").trigger('SCEventShow');
$("#obj439").trigger('SCEventShow');
$("#obj436").trigger('SCEventShow');
$("#obj445").trigger('SCEventShow');
$("#obj448").trigger('SCEventShow');
$("#obj459").trigger('SCEventShow');
	

});