pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 924;
pubcoder.page.title = pubcoder.page.title || "17";
pubcoder.page.number = pubcoder.page.number || 17;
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
var obj989_onTap_activeActionGroupIndex = -1;
var obj989_onTap_runningActionsCount = 0;
var obj989_onTap_loopCount = 0;
var obj1325_onTap_activeActionGroupIndex = -1;
var obj1325_onTap_runningActionsCount = 0;
var obj1325_onTap_loopCount = 0;
var obj1200_onTap_activeActionGroupIndex = -1;
var obj1200_onTap_runningActionsCount = 0;
var obj1200_onTap_loopCount = 0;
var obj1208_onTap_activeActionGroupIndex = -1;
var obj1208_onTap_runningActionsCount = 0;
var obj1208_onTap_loopCount = 0;
var obj944_onTap_activeActionGroupIndex = -1;
var obj944_onTap_runningActionsCount = 0;
var obj944_onTap_loopCount = 0;
var obj1215_onTap_activeActionGroupIndex = -1;
var obj1215_onTap_runningActionsCount = 0;
var obj1215_onTap_loopCount = 0;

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
		
obj989_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj989_onTap_activeActionGroupIndex = -1;
		$("#obj989").trigger("obj989_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 989) {
				console.warn("de-queueing event obj989." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj989").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj989_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_991();
function goToPage_991() {
	window.obj989_onTap_runningActionsCount = obj989_onTap_runningActionsCount + 1;

	$("#anchor122")[0].click();
	window.obj989_onTap_runningActionsCount = window.obj989_onTap_runningActionsCount - 1;

if (window.obj989_onTap_runningActionsCount < 0) {
	window.obj989_onTap_runningActionsCount = 0;
} else if (window.obj989_onTap_runningActionsCount == 0) {
	obj989_onTap_actionGroup1();
}
}













































};
obj989_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj989_onTap_activeActionGroupIndex = -1;
		$("#obj989").trigger("obj989_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 989) {
				console.warn("de-queueing event obj989." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj989").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj989_onTap_activeActionGroupIndex = 1;
	














































};
obj1325_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1325_onTap_activeActionGroupIndex = -1;
		$("#obj1325").trigger("obj1325_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1325) {
				console.warn("de-queueing event obj1325." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1325").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1325_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1327();
function goToPage_1327() {
	window.obj1325_onTap_runningActionsCount = obj1325_onTap_runningActionsCount + 1;

	$("#anchor123")[0].click();
	window.obj1325_onTap_runningActionsCount = window.obj1325_onTap_runningActionsCount - 1;

if (window.obj1325_onTap_runningActionsCount < 0) {
	window.obj1325_onTap_runningActionsCount = 0;
} else if (window.obj1325_onTap_runningActionsCount == 0) {
	obj1325_onTap_actionGroup1();
}
}













































};
obj1325_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1325_onTap_activeActionGroupIndex = -1;
		$("#obj1325").trigger("obj1325_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1325) {
				console.warn("de-queueing event obj1325." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1325").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1325_onTap_activeActionGroupIndex = 1;
	














































};
obj1200_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1200_onTap_activeActionGroupIndex = -1;
		$("#obj1200").trigger("obj1200_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1200) {
				console.warn("de-queueing event obj1200." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1200").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1200_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1202();
function goToPage_1202() {
	window.obj1200_onTap_runningActionsCount = obj1200_onTap_runningActionsCount + 1;

	$("#anchor124")[0].click();
	window.obj1200_onTap_runningActionsCount = window.obj1200_onTap_runningActionsCount - 1;

if (window.obj1200_onTap_runningActionsCount < 0) {
	window.obj1200_onTap_runningActionsCount = 0;
} else if (window.obj1200_onTap_runningActionsCount == 0) {
	obj1200_onTap_actionGroup1();
}
}













































};
obj1200_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1200_onTap_activeActionGroupIndex = -1;
		$("#obj1200").trigger("obj1200_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1200) {
				console.warn("de-queueing event obj1200." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1200").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1200_onTap_activeActionGroupIndex = 1;
	














































};
obj1208_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1208_onTap_activeActionGroupIndex = -1;
		$("#obj1208").trigger("obj1208_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1208) {
				console.warn("de-queueing event obj1208." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1208").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1208_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1203 
hide_1211();
function hide_1211() {
	var selector = "#obj1203";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1208_onTap_runningActionsCount = obj1208_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1208_onTap_runningActionsCount = window.obj1208_onTap_runningActionsCount - 1;

if (window.obj1208_onTap_runningActionsCount < 0) {
	window.obj1208_onTap_runningActionsCount = 0;
} else if (window.obj1208_onTap_runningActionsCount == 0) {
	obj1208_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1211(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1208_onTap_runningActionsCount = window.obj1208_onTap_runningActionsCount - 1;

if (window.obj1208_onTap_runningActionsCount < 0) {
	window.obj1208_onTap_runningActionsCount = 0;
} else if (window.obj1208_onTap_runningActionsCount == 0) {
	obj1208_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj1208 
hide_1212();
function hide_1212() {
	var selector = "#obj1208";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1208_onTap_runningActionsCount = obj1208_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1208_onTap_runningActionsCount = window.obj1208_onTap_runningActionsCount - 1;

if (window.obj1208_onTap_runningActionsCount < 0) {
	window.obj1208_onTap_runningActionsCount = 0;
} else if (window.obj1208_onTap_runningActionsCount == 0) {
	obj1208_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1212(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1208_onTap_runningActionsCount = window.obj1208_onTap_runningActionsCount - 1;

if (window.obj1208_onTap_runningActionsCount < 0) {
	window.obj1208_onTap_runningActionsCount = 0;
} else if (window.obj1208_onTap_runningActionsCount == 0) {
	obj1208_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj1215
(function(){
	window.obj1208_onTap_runningActionsCount = obj1208_onTap_runningActionsCount + 1;


	var selector = "#obj1215";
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
					window.obj1208_onTap_runningActionsCount = window.obj1208_onTap_runningActionsCount - 1;

if (window.obj1208_onTap_runningActionsCount < 0) {
	window.obj1208_onTap_runningActionsCount = 0;
} else if (window.obj1208_onTap_runningActionsCount == 0) {
	obj1208_onTap_actionGroup1();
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
				window.obj1208_onTap_runningActionsCount = window.obj1208_onTap_runningActionsCount - 1;

if (window.obj1208_onTap_runningActionsCount < 0) {
	window.obj1208_onTap_runningActionsCount = 0;
} else if (window.obj1208_onTap_runningActionsCount == 0) {
	obj1208_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj1203 
stopMovie_1210();
function stopMovie_1210() {
	window.obj1208_onTap_runningActionsCount = obj1208_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1203")[0];
	myVideo.pause();
	window.obj1208_onTap_runningActionsCount = window.obj1208_onTap_runningActionsCount - 1;

if (window.obj1208_onTap_runningActionsCount < 0) {
	window.obj1208_onTap_runningActionsCount = 0;
} else if (window.obj1208_onTap_runningActionsCount == 0) {
	obj1208_onTap_actionGroup1();
}
}




































};
obj1208_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1208_onTap_activeActionGroupIndex = -1;
		$("#obj1208").trigger("obj1208_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1208) {
				console.warn("de-queueing event obj1208." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1208").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1208_onTap_activeActionGroupIndex = 1;
	














































};
obj944_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj944_onTap_activeActionGroupIndex = -1;
		$("#obj944").trigger("obj944_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 944) {
				console.warn("de-queueing event obj944." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj944").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj944_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_946();
function goToPage_946() {
	window.obj944_onTap_runningActionsCount = obj944_onTap_runningActionsCount + 1;

	$("#anchor125")[0].click();
	window.obj944_onTap_runningActionsCount = window.obj944_onTap_runningActionsCount - 1;

if (window.obj944_onTap_runningActionsCount < 0) {
	window.obj944_onTap_runningActionsCount = 0;
} else if (window.obj944_onTap_runningActionsCount == 0) {
	obj944_onTap_actionGroup1();
}
}













































};
obj944_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj944_onTap_activeActionGroupIndex = -1;
		$("#obj944").trigger("obj944_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 944) {
				console.warn("de-queueing event obj944." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj944").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj944_onTap_activeActionGroupIndex = 1;
	














































};
obj1215_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1215_onTap_activeActionGroupIndex = -1;
		$("#obj1215").trigger("obj1215_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1215) {
				console.warn("de-queueing event obj1215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1215_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj1203
(function(){
	window.obj1215_onTap_runningActionsCount = obj1215_onTap_runningActionsCount + 1;


	var selector = "#obj1203";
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
					window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;

if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup1();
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
				window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;

if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1215_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1215_onTap_activeActionGroupIndex = -1;
		$("#obj1215").trigger("obj1215_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1215) {
				console.warn("de-queueing event obj1215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1215_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj1203 
playMovie_1218();
function playMovie_1218() {
	window.obj1215_onTap_runningActionsCount = obj1215_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1203")[0];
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
		    window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;

if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;

if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup2();
}
	}
}






































};
obj1215_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1215_onTap_activeActionGroupIndex = -1;
		$("#obj1215").trigger("obj1215_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1215) {
				console.warn("de-queueing event obj1215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1215_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1215 
hide_1219();
function hide_1219() {
	var selector = "#obj1215";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1215_onTap_runningActionsCount = obj1215_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;

if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1219(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;

if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1215_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1215_onTap_activeActionGroupIndex = -1;
		$("#obj1215").trigger("obj1215_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1215) {
				console.warn("de-queueing event obj1215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1215_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj1208
(function(){
	window.obj1215_onTap_runningActionsCount = obj1215_onTap_runningActionsCount + 1;


	var selector = "#obj1208";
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
					window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;

if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup4();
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
				window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;

if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1215_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1215_onTap_activeActionGroupIndex = -1;
		$("#obj1215").trigger("obj1215_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1215) {
				console.warn("de-queueing event obj1215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1215_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

















































































/*
 *
 *   obj989: Event Touch Down
 *
 */

$("#obj989").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj989_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj989_onTap is still running");
	return;
}
var obj989_onTap_runningActionsCount = 0;
var obj989_onTap_loopCount = 0;
obj989_onTap_actionGroup0();
});





































/*
 *
 *   obj1325: Event Touch Down
 *
 */

$("#obj1325").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1325_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1325_onTap is still running");
	return;
}
var obj1325_onTap_runningActionsCount = 0;
var obj1325_onTap_loopCount = 0;
obj1325_onTap_actionGroup0();
});


















/*
 *
 *   obj1200: Event Touch Down
 *
 */

$("#obj1200").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1200_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1200_onTap is still running");
	return;
}
var obj1200_onTap_runningActionsCount = 0;
var obj1200_onTap_loopCount = 0;
obj1200_onTap_actionGroup0();
});





































/*
 *
 *   obj1208: Event Touch Down
 *
 */

$("#obj1208").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1208_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1208_onTap is still running");
	return;
}
var obj1208_onTap_runningActionsCount = 0;
var obj1208_onTap_loopCount = 0;
obj1208_onTap_actionGroup0();
});


















/*
 *
 *   obj944: Event Touch Down
 *
 */

$("#obj944").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj944_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj944_onTap is still running");
	return;
}
var obj944_onTap_runningActionsCount = 0;
var obj944_onTap_loopCount = 0;
obj944_onTap_actionGroup0();
});


















/*
 *
 *   obj1215: Event Touch Down
 *
 */

$("#obj1215").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1215_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1215_onTap is still running");
	return;
}
var obj1215_onTap_runningActionsCount = 0;
var obj1215_onTap_loopCount = 0;
obj1215_onTap_actionGroup0();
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
	
$("#obj1361").trigger('SCEventShow');
$("#obj947").trigger('SCEventShow');
$("#obj928").trigger('SCEventShow');
$("#obj989").trigger('SCEventShow');
$("#obj930").trigger('SCEventShow');
$("#obj1325").trigger('SCEventShow');
$("#obj1200").trigger('SCEventShow');
$("#obj1205").trigger('SCEventShow');
$("#obj944").trigger('SCEventShow');
$("#obj1215").trigger('SCEventShow');
	

});