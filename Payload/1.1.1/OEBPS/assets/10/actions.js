pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 530;
pubcoder.page.title = pubcoder.page.title || "10";
pubcoder.page.number = pubcoder.page.number || 10;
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
var obj591_onTap_activeActionGroupIndex = -1;
var obj591_onTap_runningActionsCount = 0;
var obj591_onTap_loopCount = 0;
var obj1304_onTap_activeActionGroupIndex = -1;
var obj1304_onTap_runningActionsCount = 0;
var obj1304_onTap_loopCount = 0;
var obj541_onTap_activeActionGroupIndex = -1;
var obj541_onTap_runningActionsCount = 0;
var obj541_onTap_loopCount = 0;
var obj573_onTap_activeActionGroupIndex = -1;
var obj573_onTap_runningActionsCount = 0;
var obj573_onTap_loopCount = 0;
var obj553_onTap_activeActionGroupIndex = -1;
var obj553_onTap_runningActionsCount = 0;
var obj553_onTap_loopCount = 0;
var obj556_onTap_activeActionGroupIndex = -1;
var obj556_onTap_runningActionsCount = 0;
var obj556_onTap_loopCount = 0;
var obj567_onTap_activeActionGroupIndex = -1;
var obj567_onTap_runningActionsCount = 0;
var obj567_onTap_loopCount = 0;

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
	
(function (){
	const objId = "obj584";

	const config = {
		appdata: {
			checksum: "366310310B243E22E27973AC540A3515",
			assessmentID: "fillInTheGaps584",
			assessmentCategory: ""
		},
		options: {
			mode: "fillInModePlace",
			displayCorrectAlongTheWay: true,
			inputAriaLabel: "",
			caseSensitive: true,
			correctAnswerAccessibilityLabel : "(Correct Answer)",
			wrongAnswerAccessibilityLabel: "(Wrong Answer)",
		}
	};
	
	var controller = new SCFillInTheGaps(objId, config);
	pubcoder.controllers.SCFillInTheGaps = pubcoder.controllers.SCFillInTheGaps || {};
	pubcoder.controllers.SCFillInTheGaps[objId] = controller;
	pubcoder.controllers.all[objId] = controller;

})();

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
		
obj591_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj591_onTap_activeActionGroupIndex = -1;
		$("#obj591").trigger("obj591_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 591) {
				console.warn("de-queueing event obj591." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj591").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj591_onTap_activeActionGroupIndex = 0;
	





























//	action: Run JavaScript
runjs_595();
function runjs_595() {
	window.obj591_onTap_runningActionsCount = obj591_onTap_runningActionsCount + 1;


	pubcoder.controllers.SCFillInTheGaps["obj584"].reset(); 
	
	setTimeout(function() {
		window.obj591_onTap_runningActionsCount = window.obj591_onTap_runningActionsCount - 1;

if (window.obj591_onTap_runningActionsCount < 0) {
	window.obj591_onTap_runningActionsCount = 0;
} else if (window.obj591_onTap_runningActionsCount == 0) {
	obj591_onTap_actionGroup1();
}
	}, 1);
}

















};
obj591_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj591_onTap_activeActionGroupIndex = -1;
		$("#obj591").trigger("obj591_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 591) {
				console.warn("de-queueing event obj591." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj591").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj591_onTap_activeActionGroupIndex = 1;
	














































};
obj1304_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1304_onTap_activeActionGroupIndex = -1;
		$("#obj1304").trigger("obj1304_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1304) {
				console.warn("de-queueing event obj1304." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1304").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1304_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1306();
function goToPage_1306() {
	window.obj1304_onTap_runningActionsCount = obj1304_onTap_runningActionsCount + 1;

	$("#anchor76")[0].click();
	window.obj1304_onTap_runningActionsCount = window.obj1304_onTap_runningActionsCount - 1;

if (window.obj1304_onTap_runningActionsCount < 0) {
	window.obj1304_onTap_runningActionsCount = 0;
} else if (window.obj1304_onTap_runningActionsCount == 0) {
	obj1304_onTap_actionGroup1();
}
}













































};
obj1304_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1304_onTap_activeActionGroupIndex = -1;
		$("#obj1304").trigger("obj1304_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1304) {
				console.warn("de-queueing event obj1304." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1304").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1304_onTap_activeActionGroupIndex = 1;
	














































};
obj541_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj541_onTap_activeActionGroupIndex = -1;
		$("#obj541").trigger("obj541_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 541) {
				console.warn("de-queueing event obj541." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj541").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj541_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_543();
function goToPage_543() {
	window.obj541_onTap_runningActionsCount = obj541_onTap_runningActionsCount + 1;

	$("#anchor77")[0].click();
	window.obj541_onTap_runningActionsCount = window.obj541_onTap_runningActionsCount - 1;

if (window.obj541_onTap_runningActionsCount < 0) {
	window.obj541_onTap_runningActionsCount = 0;
} else if (window.obj541_onTap_runningActionsCount == 0) {
	obj541_onTap_actionGroup1();
}
}













































};
obj541_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj541_onTap_activeActionGroupIndex = -1;
		$("#obj541").trigger("obj541_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 541) {
				console.warn("de-queueing event obj541." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj541").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj541_onTap_activeActionGroupIndex = 1;
	














































};
obj573_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj573_onTap_activeActionGroupIndex = -1;
		$("#obj573").trigger("obj573_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 573) {
				console.warn("de-queueing event obj573." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj573").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj573_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj580 
hide_576();
function hide_576() {
	var selector = "#obj580";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj573_onTap_runningActionsCount = obj573_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj573_onTap_runningActionsCount = window.obj573_onTap_runningActionsCount - 1;

if (window.obj573_onTap_runningActionsCount < 0) {
	window.obj573_onTap_runningActionsCount = 0;
} else if (window.obj573_onTap_runningActionsCount == 0) {
	obj573_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_576(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj573_onTap_runningActionsCount = window.obj573_onTap_runningActionsCount - 1;

if (window.obj573_onTap_runningActionsCount < 0) {
	window.obj573_onTap_runningActionsCount = 0;
} else if (window.obj573_onTap_runningActionsCount == 0) {
	obj573_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj573 
hide_577();
function hide_577() {
	var selector = "#obj573";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj573_onTap_runningActionsCount = obj573_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj573_onTap_runningActionsCount = window.obj573_onTap_runningActionsCount - 1;

if (window.obj573_onTap_runningActionsCount < 0) {
	window.obj573_onTap_runningActionsCount = 0;
} else if (window.obj573_onTap_runningActionsCount == 0) {
	obj573_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_577(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj573_onTap_runningActionsCount = window.obj573_onTap_runningActionsCount - 1;

if (window.obj573_onTap_runningActionsCount < 0) {
	window.obj573_onTap_runningActionsCount = 0;
} else if (window.obj573_onTap_runningActionsCount == 0) {
	obj573_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj567
(function(){
	window.obj573_onTap_runningActionsCount = obj573_onTap_runningActionsCount + 1;


	var selector = "#obj567";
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
					window.obj573_onTap_runningActionsCount = window.obj573_onTap_runningActionsCount - 1;

if (window.obj573_onTap_runningActionsCount < 0) {
	window.obj573_onTap_runningActionsCount = 0;
} else if (window.obj573_onTap_runningActionsCount == 0) {
	obj573_onTap_actionGroup1();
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
				window.obj573_onTap_runningActionsCount = window.obj573_onTap_runningActionsCount - 1;

if (window.obj573_onTap_runningActionsCount < 0) {
	window.obj573_onTap_runningActionsCount = 0;
} else if (window.obj573_onTap_runningActionsCount == 0) {
	obj573_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj580 
stopMovie_575();
function stopMovie_575() {
	window.obj573_onTap_runningActionsCount = obj573_onTap_runningActionsCount + 1;

	var myVideo = $("#obj580")[0];
	myVideo.pause();
	window.obj573_onTap_runningActionsCount = window.obj573_onTap_runningActionsCount - 1;

if (window.obj573_onTap_runningActionsCount < 0) {
	window.obj573_onTap_runningActionsCount = 0;
} else if (window.obj573_onTap_runningActionsCount == 0) {
	obj573_onTap_actionGroup1();
}
}




































};
obj573_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj573_onTap_activeActionGroupIndex = -1;
		$("#obj573").trigger("obj573_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 573) {
				console.warn("de-queueing event obj573." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj573").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj573_onTap_activeActionGroupIndex = 1;
	














































};
obj553_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj553_onTap_activeActionGroupIndex = -1;
		$("#obj553").trigger("obj553_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 553) {
				console.warn("de-queueing event obj553." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj553").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj553_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_555();
function goToPage_555() {
	window.obj553_onTap_runningActionsCount = obj553_onTap_runningActionsCount + 1;

	$("#anchor78")[0].click();
	window.obj553_onTap_runningActionsCount = window.obj553_onTap_runningActionsCount - 1;

if (window.obj553_onTap_runningActionsCount < 0) {
	window.obj553_onTap_runningActionsCount = 0;
} else if (window.obj553_onTap_runningActionsCount == 0) {
	obj553_onTap_actionGroup1();
}
}













































};
obj553_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj553_onTap_activeActionGroupIndex = -1;
		$("#obj553").trigger("obj553_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 553) {
				console.warn("de-queueing event obj553." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj553").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj553_onTap_activeActionGroupIndex = 1;
	














































};
obj556_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj556_onTap_activeActionGroupIndex = -1;
		$("#obj556").trigger("obj556_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 556) {
				console.warn("de-queueing event obj556." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj556").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj556_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_558();
function goToPage_558() {
	window.obj556_onTap_runningActionsCount = obj556_onTap_runningActionsCount + 1;

	$("#anchor79")[0].click();
	window.obj556_onTap_runningActionsCount = window.obj556_onTap_runningActionsCount - 1;

if (window.obj556_onTap_runningActionsCount < 0) {
	window.obj556_onTap_runningActionsCount = 0;
} else if (window.obj556_onTap_runningActionsCount == 0) {
	obj556_onTap_actionGroup1();
}
}













































};
obj556_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj556_onTap_activeActionGroupIndex = -1;
		$("#obj556").trigger("obj556_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 556) {
				console.warn("de-queueing event obj556." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj556").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj556_onTap_activeActionGroupIndex = 1;
	














































};
obj567_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj567_onTap_activeActionGroupIndex = -1;
		$("#obj567").trigger("obj567_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 567) {
				console.warn("de-queueing event obj567." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj567").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj567_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj580
(function(){
	window.obj567_onTap_runningActionsCount = obj567_onTap_runningActionsCount + 1;


	var selector = "#obj580";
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
					window.obj567_onTap_runningActionsCount = window.obj567_onTap_runningActionsCount - 1;

if (window.obj567_onTap_runningActionsCount < 0) {
	window.obj567_onTap_runningActionsCount = 0;
} else if (window.obj567_onTap_runningActionsCount == 0) {
	obj567_onTap_actionGroup1();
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
				window.obj567_onTap_runningActionsCount = window.obj567_onTap_runningActionsCount - 1;

if (window.obj567_onTap_runningActionsCount < 0) {
	window.obj567_onTap_runningActionsCount = 0;
} else if (window.obj567_onTap_runningActionsCount == 0) {
	obj567_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj567_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj567_onTap_activeActionGroupIndex = -1;
		$("#obj567").trigger("obj567_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 567) {
				console.warn("de-queueing event obj567." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj567").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj567_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj580 
playMovie_570();
function playMovie_570() {
	window.obj567_onTap_runningActionsCount = obj567_onTap_runningActionsCount + 1;

	var myVideo = $("#obj580")[0];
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
		    window.obj567_onTap_runningActionsCount = window.obj567_onTap_runningActionsCount - 1;

if (window.obj567_onTap_runningActionsCount < 0) {
	window.obj567_onTap_runningActionsCount = 0;
} else if (window.obj567_onTap_runningActionsCount == 0) {
	obj567_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj567_onTap_runningActionsCount = window.obj567_onTap_runningActionsCount - 1;

if (window.obj567_onTap_runningActionsCount < 0) {
	window.obj567_onTap_runningActionsCount = 0;
} else if (window.obj567_onTap_runningActionsCount == 0) {
	obj567_onTap_actionGroup2();
}
	}
}






































};
obj567_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj567_onTap_activeActionGroupIndex = -1;
		$("#obj567").trigger("obj567_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 567) {
				console.warn("de-queueing event obj567." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj567").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj567_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj567 
hide_571();
function hide_571() {
	var selector = "#obj567";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj567_onTap_runningActionsCount = obj567_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj567_onTap_runningActionsCount = window.obj567_onTap_runningActionsCount - 1;

if (window.obj567_onTap_runningActionsCount < 0) {
	window.obj567_onTap_runningActionsCount = 0;
} else if (window.obj567_onTap_runningActionsCount == 0) {
	obj567_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_571(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj567_onTap_runningActionsCount = window.obj567_onTap_runningActionsCount - 1;

if (window.obj567_onTap_runningActionsCount < 0) {
	window.obj567_onTap_runningActionsCount = 0;
} else if (window.obj567_onTap_runningActionsCount == 0) {
	obj567_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj567_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj567_onTap_activeActionGroupIndex = -1;
		$("#obj567").trigger("obj567_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 567) {
				console.warn("de-queueing event obj567." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj567").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj567_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj573
(function(){
	window.obj567_onTap_runningActionsCount = obj567_onTap_runningActionsCount + 1;


	var selector = "#obj573";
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
					window.obj567_onTap_runningActionsCount = window.obj567_onTap_runningActionsCount - 1;

if (window.obj567_onTap_runningActionsCount < 0) {
	window.obj567_onTap_runningActionsCount = 0;
} else if (window.obj567_onTap_runningActionsCount == 0) {
	obj567_onTap_actionGroup4();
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
				window.obj567_onTap_runningActionsCount = window.obj567_onTap_runningActionsCount - 1;

if (window.obj567_onTap_runningActionsCount < 0) {
	window.obj567_onTap_runningActionsCount = 0;
} else if (window.obj567_onTap_runningActionsCount == 0) {
	obj567_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj567_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj567_onTap_activeActionGroupIndex = -1;
		$("#obj567").trigger("obj567_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 567) {
				console.warn("de-queueing event obj567." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj567").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj567_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj591: Event Touch Down
 *
 */

$("#obj591").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj591_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj591_onTap is still running");
	return;
}
var obj591_onTap_runningActionsCount = 0;
var obj591_onTap_loopCount = 0;
obj591_onTap_actionGroup0();
});





































/*
 *
 *   obj1304: Event Touch Down
 *
 */

$("#obj1304").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1304_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1304_onTap is still running");
	return;
}
var obj1304_onTap_runningActionsCount = 0;
var obj1304_onTap_loopCount = 0;
obj1304_onTap_actionGroup0();
});


















/*
 *
 *   obj541: Event Touch Down
 *
 */

$("#obj541").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj541_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj541_onTap is still running");
	return;
}
var obj541_onTap_runningActionsCount = 0;
var obj541_onTap_loopCount = 0;
obj541_onTap_actionGroup0();
});





































/*
 *
 *   obj573: Event Touch Down
 *
 */

$("#obj573").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj573_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj573_onTap is still running");
	return;
}
var obj573_onTap_runningActionsCount = 0;
var obj573_onTap_loopCount = 0;
obj573_onTap_actionGroup0();
});


















/*
 *
 *   obj553: Event Touch Down
 *
 */

$("#obj553").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj553_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj553_onTap is still running");
	return;
}
var obj553_onTap_runningActionsCount = 0;
var obj553_onTap_loopCount = 0;
obj553_onTap_actionGroup0();
});


















/*
 *
 *   obj556: Event Touch Down
 *
 */

$("#obj556").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj556_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj556_onTap is still running");
	return;
}
var obj556_onTap_runningActionsCount = 0;
var obj556_onTap_loopCount = 0;
obj556_onTap_actionGroup0();
});


















/*
 *
 *   obj567: Event Touch Down
 *
 */

$("#obj567").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj567_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj567_onTap is still running");
	return;
}
var obj567_onTap_runningActionsCount = 0;
var obj567_onTap_loopCount = 0;
obj567_onTap_actionGroup0();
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
	
$("#obj586").trigger('SCEventShow');
$("#obj584").trigger('SCEventShow');
$("#obj591").trigger('SCEventShow');
$("#obj536").trigger('SCEventShow');
$("#obj1304").trigger('SCEventShow');
$("#obj541").trigger('SCEventShow');
$("#obj544").trigger('SCEventShow');
$("#obj553").trigger('SCEventShow');
$("#obj556").trigger('SCEventShow');
$("#obj567").trigger('SCEventShow');
	

});